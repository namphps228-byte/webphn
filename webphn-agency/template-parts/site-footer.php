<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

$webphn_view  = function_exists( 'webphn_section_view' ) ? webphn_section_view() : '';
$is_home      = '' === $webphn_view && ( is_front_page() || is_page_template( 'page-webphn-home.php' ) );
$home_url     = home_url( '/' );
$services_url = function_exists( 'webphn_services_url' ) ? webphn_services_url() : home_url( '/dich-vu/' );
$mission_url  = function_exists( 'webphn_mission_url' ) ? webphn_mission_url() : home_url( '/su-menh/' );
$blog_url     = get_post_type_archive_link( 'post' );
if ( ! $blog_url ) {
	$blog_url = home_url( '/blog/' );
}
$work_url    = $is_home ? '#work' : home_url( '/#work' );
$contact_url = $is_home ? '#contact' : home_url( '/#contact' );
$top_target  = $is_home ? '#top' : '#webphn-main-content';
?>
<footer class="webphn-global-footer">
	<div class="webphn-footer-inner">
		<div class="webphn-footer-top">
			<div class="webphn-footer-brand-col">
				<a class="webphn-brand" href="<?php echo esc_url( $home_url ); ?>" aria-label="WEBPHN — Trang chủ" data-magnetic="0.18">
					<span class="webphn-brand-mark" aria-hidden="true">w</span>
					<span class="webphn-brand-word">webphn<sup>®</sup></span>
				</a>
				<p class="webphn-footer-tagline">Hiểu điều bạn cần.<br>Kết nối sáng tạo, công nghệ &amp; tăng trưởng.</p>
				<span class="webphn-footer-coord">10°20′ N · 107°05′ E · VŨNG TÀU, VIỆT NAM</span>
			</div>

			<div class="webphn-footer-nav" aria-label="Điều hướng cuối trang">
				<div>
					<span class="webphn-footer-col-title">KHÁM PHÁ</span>
					<a href="<?php echo esc_url( $home_url ); ?>">Trang chủ</a>
					<a href="<?php echo esc_url( $services_url ); ?>">Dịch vụ</a>
					<a href="<?php echo esc_url( $mission_url ); ?>">Sứ mệnh</a>
					<a href="<?php echo esc_url( $blog_url ); ?>">Insights</a>
				</div>
				<div>
					<span class="webphn-footer-col-title">KẾT NỐI</span>
					<a href="<?php echo esc_url( $work_url ); ?>">Case Studies</a>
					<a href="<?php echo esc_url( $contact_url ); ?>">Gửi Brief dự án</a>
					<a href="mailto:<?php echo esc_attr( get_option( 'admin_email' ) ); ?>"><?php echo esc_html( get_option( 'admin_email' ) ); ?></a>
				</div>
			</div>

			<a class="webphn-back-top" href="<?php echo esc_url( $top_target ); ?>" data-magnetic="0.25" data-cursor="TOP">
				<span>Về đầu trang</span>
				<i aria-hidden="true">↑</i>
			</a>
		</div>

		<div class="webphn-footer-wordmark" aria-hidden="true">webphn<span>✳</span></div>

		<div class="webphn-footer-bottom">
			<span>© <?php echo esc_html( wp_date( 'Y' ) ); ?> WEBPHN. Creative &amp; Digital Brand Agency.</span>
			<span>CREATIVE · 3D WEB · PERFORMANCE</span>
			<span>Cảm hứng biển đêm. Tư duy rộng mở.</span>
		</div>
	</div>
</footer>
