<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

$webphn_view = function_exists( 'webphn_section_view' ) ? webphn_section_view() : '';
$is_home     = '' === $webphn_view && ( is_front_page() || is_page_template( 'page-webphn-home.php' ) );
$is_services = 'services' === $webphn_view;
$is_mission  = 'mission' === $webphn_view;
$is_blog     = ! $is_home && ! $is_services && ! $is_mission && ( is_home() || is_archive() || is_singular( 'post' ) || is_search() );

$home_url     = home_url( '/' );
$services_url = function_exists( 'webphn_services_url' ) ? webphn_services_url() : home_url( '/dich-vu/' );
$mission_url  = function_exists( 'webphn_mission_url' ) ? webphn_mission_url() : home_url( '/su-menh/' );
$blog_url     = get_post_type_archive_link( 'post' );
if ( ! $blog_url ) {
	$blog_url = home_url( '/blog/' );
}
$contact_url = $is_home ? '#contact' : home_url( '/#contact' );
?>
<a class="webphn-skip-link" href="#webphn-main-content">Đến nội dung chính</a>

<header class="webphn-global-header" data-webphn-header>
	<div class="webphn-header-inner">
		<a class="webphn-brand" href="<?php echo esc_url( $is_home ? '#top' : $home_url ); ?>" aria-label="WEBPHN — Trang chủ" data-magnetic="0.22">
			<span class="webphn-brand-mark" aria-hidden="true">w</span>
			<span class="webphn-brand-word">webphn<sup>®</sup></span>
		</a>

		<nav class="webphn-desktop-nav" aria-label="Điều hướng chính">
			<a href="<?php echo esc_url( $home_url ); ?>" <?php echo $is_home ? 'aria-current="page" class="is-active"' : ''; ?>>Trang chủ</a>
			<a href="<?php echo esc_url( $services_url ); ?>" <?php echo $is_services ? 'aria-current="page" class="is-active"' : ''; ?>>Dịch vụ</a>
			<a href="<?php echo esc_url( $mission_url ); ?>" <?php echo $is_mission ? 'aria-current="page" class="is-active"' : ''; ?>>Sứ mệnh</a>
			<a href="<?php echo esc_url( $blog_url ); ?>" <?php echo $is_blog ? 'aria-current="page" class="is-active"' : ''; ?>>Insights</a>
		</nav>

		<div class="webphn-header-actions">
			<a class="webphn-header-cta" href="<?php echo esc_url( $contact_url ); ?>" data-magnetic="0.28" data-cursor="BRIEF">
				<span>Bắt đầu dự án</span>
				<i aria-hidden="true">✳</i>
			</a>
			<button class="webphn-menu-btn" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="webphn-mobile-drawer" data-magnetic="0.2">
				<span></span><span></span>
			</button>
		</div>
	</div>
</header>

<nav id="webphn-mobile-drawer" class="webphn-mobile-drawer" aria-label="Điều hướng trên điện thoại" hidden>
	<div class="webphn-mobile-drawer-inner">
		<span class="webphn-drawer-eyebrow">ĐIỀU HƯỚNG · WEBPHN</span>
		<a href="<?php echo esc_url( $home_url ); ?>" <?php echo $is_home ? 'aria-current="page"' : ''; ?>><span>01</span>Trang chủ</a>
		<a href="<?php echo esc_url( $services_url ); ?>" <?php echo $is_services ? 'aria-current="page"' : ''; ?>><span>02</span>Dịch vụ</a>
		<a href="<?php echo esc_url( $mission_url ); ?>" <?php echo $is_mission ? 'aria-current="page"' : ''; ?>><span>03</span>Sứ mệnh</a>
		<a href="<?php echo esc_url( $blog_url ); ?>" <?php echo $is_blog ? 'aria-current="page"' : ''; ?>><span>04</span>Insights</a>
		<a class="webphn-drawer-cta" href="<?php echo esc_url( $contact_url ); ?>">Bắt đầu dự án <span aria-hidden="true">✳</span></a>
	</div>
</nav>
