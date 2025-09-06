<?php
add_action('wp_enqueue_scripts', 'edenhills_scripts');

function edenhills_scripts() {
    // === СТИЛИ ===

    //  Критические стили (fonts, header, hero) — без defer
    wp_enqueue_style('edenhills-critical-style', get_stylesheet_uri());

    //  Swiper (грузим раньше, чтобы переопределить в style.min.css)
    wp_enqueue_style('edenhills-swiper-style', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', array(), null, 'all');

    // Телефонная маска
    

    //  Основной style.min.css (должен идти ПОСЛЕ библиотек)
    wp_enqueue_style('edenhills-main-style', get_template_directory_uri() . '/assets/css/style.min.css', array('edenhills-swiper-style'), null, 'all');

    // === СКРИПТЫ ===

    wp_enqueue_script('edenhills-tailwindcss-script', 'https://cdn.tailwindcss.com', array(), null, true);
    wp_enqueue_script('edenhills-swiper-script', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), null, true);
 
    wp_enqueue_script('edenhills-main-script', get_template_directory_uri() . '/assets/js/script.js', array(), null, true);
} 

// === Отложенная загрузка только НЕ-критичных стилей ===
add_filter('style_loader_tag', 'edenhills_defer_styles', 10, 4);
function edenhills_defer_styles($html, $handle, $href, $media) {
    $defer_handles = array(
        'edenhills-swiper-style'
    );

    if (in_array($handle, $defer_handles)) {
        return "<link rel='preload' as='style' href='{$href}' onload=\"this.onload=null;this.rel='stylesheet'\">";
    }

    return $html;
} 


add_filter('wpcf7_autop_or_not', '__return_false');

function custom_body_class($classes) {
    if (is_page()) {
        $custom_class = get_field('custom_body_class');
        if ($custom_class) {
            $classes[] = esc_attr($custom_class);
        }
    }
    return $classes;
}
add_filter('body_class', 'custom_body_class');
 

add_action('wpcf7_mail_sent', 'log_cf7_submission_data', 5);

function log_cf7_submission_data($cf7) {
    $submission = WPCF7_Submission::get_instance();
    if (!$submission) return;

    $data = $submission->get_posted_data();

    // Устанавливаем часовой пояс на Dubai
    $timezone = new DateTimeZone('Asia/Dubai');
    $now = new DateTime('now', $timezone);
    $date_str = $now->format('Y-m-d H:i:s');

    $log = "=== {$date_str} (Asia/Dubai) ===\n";
    $log .= "Referer: " . ($_SERVER['HTTP_REFERER'] ?? 'unknown') . "\n";
    $log .= print_r($data, true) . "\n\n";

    $log_file = WP_CONTENT_DIR . '/uploads/cf7-leads-log.txt';
    file_put_contents($log_file, $log, FILE_APPEND);
}
 

?>