<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

function webphn_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	register_nav_menus( array( 'primary' => 'Menu chính WEBPHN' ) );
}
add_action( 'after_setup_theme', 'webphn_theme_setup' );

function webphn_register_brief_cpt() {
	register_post_type(
		'webphn_brief',
		array(
			'labels'       => array(
				'name'          => 'Brief dự án',
				'singular_name' => 'Brief dự án',
				'menu_name'     => 'Brief dự án',
				'all_items'     => 'Tất cả Brief',
			),
			'public'       => false,
			'show_ui'      => true,
			'show_in_menu' => true,
			'menu_icon'    => 'dashicons-email-alt',
			'supports'     => array( 'title', 'editor', 'custom-fields' ),
			'capabilities' => array(
				'create_posts' => 'do_not_allow',
			),
			'map_meta_cap' => true,
		)
	);
}
add_action( 'init', 'webphn_register_brief_cpt' );

function webphn_is_landing_page() {
	return '' === webphn_section_view() && ( is_front_page() || is_page_template( 'page-webphn-home.php' ) );
}

function webphn_register_query_vars( $vars ) {
	$vars[] = 'webphn_view';
	return $vars;
}
add_filter( 'query_vars', 'webphn_register_query_vars' );

function webphn_sections() {
	return array(
		'services' => array( 'slug' => 'dich-vu', 'title' => 'Dịch vụ' ),
		'mission'  => array( 'slug' => 'su-menh', 'title' => 'Sứ mệnh' ),
	);
}

function webphn_section_view() {
	$sections = webphn_sections();
	$view     = get_query_var( 'webphn_view' );
	if ( is_string( $view ) && isset( $sections[ $view ] ) ) { return $view; }
	if ( is_front_page() ) { return ''; }
	foreach ( $sections as $key => $section ) {
		if ( is_page( $section['slug'] ) ) { return $key; }
	}
	foreach ( $sections as $key => $section ) {
		if ( is_page_template( 'page-webphn-' . $key . '.php' ) ) { return $key; }
	}
	return '';
}

function webphn_is_services_page() { return 'services' === webphn_section_view(); }
function webphn_services_url() { return webphn_section_url( 'services' ); }
function webphn_mission_url() { return webphn_section_url( 'mission' ); }

function webphn_section_url( $key ) {
	static $urls = array();
	if ( isset( $urls[ $key ] ) ) { return $urls[ $key ]; }
	$sections = webphn_sections();
	$front_id = (int) get_option( 'page_on_front' );
	$page     = get_page_by_path( $sections[ $key ]['slug'], OBJECT, 'page' );
	if ( $page && 'publish' === get_post_status( $page ) && (int) $page->ID !== $front_id ) {
		$urls[ $key ] = get_permalink( $page );
		return $urls[ $key ];
	}
	$pages = get_pages(
		array(
			'post_status' => 'publish',
			'meta_key'    => '_wp_page_template',
			'meta_value'  => 'page-webphn-' . $key . '.php',
			'number'      => 1,
			'exclude'     => $front_id ? array( $front_id ) : array(),
		)
	);
	if ( $pages ) {
		$urls[ $key ] = get_permalink( $pages[0] );
	} else {
		$urls[ $key ] = add_query_arg( 'webphn_view', $key, home_url( '/' ) );
	}
	return $urls[ $key ];
}

function webphn_services_template( $template ) {
	$view = webphn_section_view();
	if ( '' !== $view ) {
		return get_theme_file_path( 'page-webphn-' . $view . '.php' );
	}
	return $template;
}
add_filter( 'template_include', 'webphn_services_template', 99 );

function webphn_services_canonical_redirect( $redirect ) {
	return in_array( get_query_var( 'webphn_view' ), array( 'mission', 'services' ), true ) ? false : $redirect;
}
add_filter( 'redirect_canonical', 'webphn_services_canonical_redirect' );

function webphn_services_canonical_url( $url ) {
	$view = webphn_section_view();
	return '' !== $view ? webphn_section_url( $view ) : $url;
}
add_filter( 'get_canonical_url', 'webphn_services_canonical_url' );

function webphn_services_document_title( $parts ) {
	$view = webphn_section_view();
	if ( '' !== $view ) {
		$parts['title'] = webphn_sections()[ $view ]['title'];
		$parts['site']  = get_bloginfo( 'name' );
		unset( $parts['tagline'] );
	}
	return $parts;
}
add_filter( 'document_title_parts', 'webphn_services_document_title' );

function webphn_enqueue_assets() {
	$version = wp_get_theme()->get( 'Version' );

	wp_enqueue_style( 'webphn-theme', get_stylesheet_uri(), array(), $version );
	wp_enqueue_style( 'webphn-experience', get_theme_file_uri( 'webphn-experience.css' ), array( 'webphn-theme' ), $version );
	wp_enqueue_style( 'webphn-motion', get_theme_file_uri( 'webphn-motion.css' ), array( 'webphn-experience' ), $version );

	wp_enqueue_script( 'webphn-experience', get_theme_file_uri( 'webphn-experience.js' ), array(), $version, true );
	wp_localize_script(
		'webphn-experience',
		'webphnConfig',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'webphn_brief_nonce' ),
			'homeUrl' => home_url( '/' ),
		)
	);

	if ( 'mission' === webphn_section_view() ) {
		wp_enqueue_style( 'webphn-mission', get_theme_file_uri( 'su-menh.css' ), array( 'webphn-motion' ), $version );
		wp_enqueue_script( 'webphn-motion', get_theme_file_uri( 'webphn-motion.js' ), array( 'webphn-experience' ), $version, true );
		wp_enqueue_script( 'webphn-mission', get_theme_file_uri( 'su-menh.js' ), array( 'webphn-motion' ), $version, true );
		return;
	}

	if ( webphn_is_services_page() ) {
		wp_enqueue_style( 'webphn-services', get_theme_file_uri( 'services.css' ), array( 'webphn-motion' ), $version );
		wp_enqueue_script( 'webphn-services', get_theme_file_uri( 'services.js' ), array( 'webphn-experience' ), $version, true );
		wp_enqueue_script( 'webphn-motion', get_theme_file_uri( 'webphn-motion.js' ), array( 'webphn-services' ), $version, true );
		wp_enqueue_script( 'webphn-beacon', get_theme_file_uri( 'beacon.js' ), array( 'webphn-motion' ), $version, true );
		return;
	}

	if ( webphn_is_landing_page() ) {
		wp_enqueue_style( 'webphn-layout', get_theme_file_uri( 'styles.css' ), array( 'webphn-motion' ), $version );
		wp_enqueue_style( 'webphn-night', get_theme_file_uri( 'agency-night.css' ), array( 'webphn-layout' ), $version );
		wp_enqueue_script( 'webphn-motion', get_theme_file_uri( 'webphn-motion.js' ), array( 'webphn-experience' ), $version, true );
		wp_enqueue_script( 'webphn-orbit', get_theme_file_uri( 'night-orbit.js' ), array( 'webphn-motion' ), $version, true );
		wp_enqueue_script( 'webphn-home', get_theme_file_uri( 'app.js' ), array( 'webphn-orbit' ), $version, true );
		return;
	}

	// Standard pages, Insights archive & Single post
	wp_enqueue_script( 'webphn-motion', get_theme_file_uri( 'webphn-motion.js' ), array( 'webphn-experience' ), $version, true );
}
add_action( 'wp_enqueue_scripts', 'webphn_enqueue_assets' );

function webphn_handle_submit_brief() {
	if ( ! check_ajax_referer( 'webphn_brief_nonce', 'nonce', false ) ) {
		wp_send_json_error( array( 'message' => 'Phiên làm việc hết hạn, vui lòng tải lại trang.' ), 403 );
	}

	$honeypot = isset( $_POST['website_url'] ) ? trim( (string) wp_unslash( $_POST['website_url'] ) ) : '';
	if ( '' !== $honeypot ) {
		wp_send_json_success( array( 'ref' => 'WP-OK' ) );
	}

	$name     = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
	$company  = isset( $_POST['company'] ) ? sanitize_text_field( wp_unslash( $_POST['company'] ) ) : '';
	$contact  = isset( $_POST['contact'] ) ? sanitize_text_field( wp_unslash( $_POST['contact'] ) ) : '';
	$budget   = isset( $_POST['budget'] ) ? sanitize_text_field( wp_unslash( $_POST['budget'] ) ) : '';
	$timeline = isset( $_POST['timeline'] ) ? sanitize_text_field( wp_unslash( $_POST['timeline'] ) ) : '';
	$message  = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

	$raw_services = isset( $_POST['services'] ) && is_array( $_POST['services'] ) ? wp_unslash( $_POST['services'] ) : array();
	$services     = array_values( array_filter( array_map( 'sanitize_text_field', $raw_services ) ) );

	if ( '' === $name || '' === $contact ) {
		wp_send_json_error( array( 'message' => 'Thiếu họ tên hoặc thông tin liên hệ.' ), 400 );
	}

	$services_label = ! empty( $services ) ? implode( ', ', $services ) : 'Cần tư vấn thêm';
	$body           = sprintf(
		"Họ tên: %s\nThương hiệu: %s\nLiên hệ: %s\nDịch vụ: %s\nNgân sách: %s\nThời gian: %s\n\nBài toán:\n%s",
		$name,
		$company ? $company : 'Chưa cung cấp',
		$contact,
		$services_label,
		$budget ? $budget : 'Chưa chọn',
		$timeline ? $timeline : 'Linh hoạt',
		$message ? $message : 'Chưa cung cấp'
	);

	$post_id = wp_insert_post(
		array(
			'post_type'    => 'webphn_brief',
			'post_status'  => 'publish',
			'post_title'   => sprintf( '%s — %s', $name, $company ? $company : $contact ),
			'post_content' => $body,
		),
		true
	);

	if ( is_wp_error( $post_id ) ) {
		wp_send_json_error( array( 'message' => 'Không thể lưu yêu cầu lúc này.' ), 500 );
	}

	update_post_meta( $post_id, '_webphn_company', $company );
	update_post_meta( $post_id, '_webphn_contact', $contact );
	update_post_meta( $post_id, '_webphn_budget', $budget );
	update_post_meta( $post_id, '_webphn_timeline', $timeline );
	update_post_meta( $post_id, '_webphn_services', $services_label );

	$ref     = 'WP-' . $post_id;
	$to      = get_option( 'admin_email' );
	$subject = sprintf( '[WEBPHN Brief %s] %s (%s)', $ref, $name, $services_label );
	@wp_mail( $to, $subject, $body );

	wp_send_json_success( array( 'ref' => $ref ) );
}
add_action( 'wp_ajax_webphn_submit_brief', 'webphn_handle_submit_brief' );
add_action( 'wp_ajax_nopriv_webphn_submit_brief', 'webphn_handle_submit_brief' );

function webphn_mission_photo( $slot, $fallback_alt ) {
	$id  = absint( get_theme_mod( 'webphn_mission_' . $slot, 0 ) );
	$url = $id && wp_attachment_is_image( $id ) ? wp_get_attachment_image_url( $id, 'full' ) : false;
	if ( $url ) {
		return array(
			'url'     => $url,
			'alt'     => (string) get_post_meta( $id, '_wp_attachment_image_alt', true ),
			'caption' => (string) wp_get_attachment_caption( $id ),
			'custom'  => true,
		);
	}
	return array(
		'url'     => get_theme_file_uri( 'assets/mission/' . $slot . '.jpg' ),
		'alt'     => $fallback_alt,
		'caption' => '',
		'custom'  => false,
	);
}

function webphn_customize_register( $customizer ) {
	$customizer->add_section( 'webphn_home', array( 'title' => 'Trang chủ WEBPHN', 'priority' => 30 ) );
	$fields = array(
		'webphn_hero_line_one'    => array( 'Tiêu đề dòng 1', 'Ý tưởng lớn.' ),
		'webphn_hero_line_two'    => array( 'Tiêu đề dòng 2', 'Dấu ấn số.' ),
		'webphn_hero_description' => array( 'Mô tả đầu trang', 'Cần được biết đến, được tin chọn hay một nền tảng số khác biệt? WEBPHN kết nối sáng tạo, công nghệ 3D và tăng trưởng theo đúng bài toán thương hiệu.' ),
	);
	foreach ( $fields as $key => $field ) {
		$is_description = 'webphn_hero_description' === $key;
		$customizer->add_setting( $key, array( 'default' => $field[1], 'sanitize_callback' => $is_description ? 'sanitize_textarea_field' : 'sanitize_text_field' ) );
		$customizer->add_control( $key, array( 'label' => $field[0], 'section' => 'webphn_home', 'type' => $is_description ? 'textarea' : 'text' ) );
	}
	$customizer->add_section( 'webphn_mission', array( 'title' => 'Sứ mệnh WEBPHN', 'priority' => 31 ) );
	foreach ( array( 'studio' => 'Ảnh mở đầu', 'workshop' => 'Ảnh hoạt động đội ngũ' ) as $slot => $label ) {
		$setting = 'webphn_mission_' . $slot;
		$customizer->add_setting( $setting, array( 'default' => 0, 'sanitize_callback' => 'absint' ) );
		$customizer->add_control(
			new WP_Customize_Media_Control(
				$customizer,
				$setting,
				array(
					'label'     => $label,
					'section'   => 'webphn_mission',
					'mime_type' => 'image',
				)
			)
		);
	}
}
add_action( 'customize_register', 'webphn_customize_register' );
