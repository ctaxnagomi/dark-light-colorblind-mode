<?php
/**
 * Plugin Name: Accessibility Theme Mode Toggle
 * Description: Dark, Light, and Colorblind mode toggle with colorblind-aware palette. Shortcode: [mode_toggle]
 * Version: 0.0.0.0
 * Author: Rikayu Wilzam/ctaxnagom
 * License: MIT
 */

if (!defined('ABSPATH')) { exit; }

function a11y_tmt_enqueue_once() {
  static $done = false; if ($done) return; $done = true;
  $base = plugin_dir_url(__FILE__);
  wp_enqueue_style('a11y-tmt-style', $base . 'assets/css/styles.css', [], '0.0.0.0');
  wp_enqueue_script('a11y-tmt-script', $base . 'assets/js/toggle.js', [], '0.0.0.0', true);
}

function a11y_tmt_shortcode($atts = [], $content = null) {
  a11y_tmt_enqueue_once();
  ob_start(); ?>
  <div class="a11y-theme-toggle" data-component="a11y-toggle">
    <div class="toggle" role="radiogroup" aria-label="Theme mode">
      <button class="option" data-mode="light" role="radio" aria-checked="false" aria-label="Switch to light mode">Light</button>
      <button class="option" data-mode="dark" role="radio" aria-checked="false" aria-label="Switch to dark mode">Dark</button>
      <button class="option" data-mode="colorblind" role="radio" aria-checked="false" aria-label="Switch to colorblind mode">Colorblind</button>
      <span class="slider" aria-hidden="true"></span>
    </div>
  </div>
  <?php return trim(ob_get_clean());
}

add_shortcode('mode_toggle', 'a11y_tmt_shortcode');
