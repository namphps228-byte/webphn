<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
$blog_url = get_post_type_archive_link( 'post' );
if ( ! $blog_url ) {
	$blog_url = home_url( '/blog/' );
}
?>
<main id="webphn-main-content" class="webphn-single-main">
<?php while ( have_posts() ) : the_post();
	$cats      = get_the_category();
	$cat_name  = ! empty( $cats ) ? $cats[0]->name : 'Insights';
	$word_cnt  = str_word_count( wp_strip_all_tags( get_the_content() ) );
	$read_mins = max( 1, (int) ceil( $word_cnt / 220 ) );
?>
	<article id="post-<?php the_ID(); ?>" <?php post_class( 'webphn-single-article' ); ?>>
		<header class="webphn-single-hero">
			<canvas class="phn-ink" data-phn-ink="tide" aria-hidden="true"></canvas>
			<div class="webphn-single-wrap">
				<div class="webphn-single-breadcrumb">
					<a href="<?php echo esc_url( $blog_url ); ?>">← Tất cả Insights</a>
					<span>/</span>
					<span><?php echo esc_html( $cat_name ); ?></span>
				</div>
				<h1 class="webphn-single-title"><?php the_title(); ?></h1>
				<div class="webphn-single-meta">
					<span>Đăng ngày <time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date( 'd/m/Y' ) ); ?></time></span>
					<span>·</span>
					<span><?php echo esc_html( $read_mins ); ?> phút đọc</span>
					<span>·</span>
					<span>WEBPHN Editorial</span>
				</div>
			</div>
		</header>

		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="webphn-single-cover webphn-single-wrap">
				<?php the_post_thumbnail( 'full' ); ?>
			</figure>
		<?php endif; ?>

		<div class="webphn-single-body webphn-single-wrap">
			<div class="webphn-prose">
				<?php the_content(); ?>
			</div>
			<?php wp_link_pages(); ?>

			<nav class="webphn-post-nav" aria-label="Bài viết liên tiếp">
				<div class="webphn-post-nav-prev"><?php previous_post_link( '<span>Bài trước</span>%link' ); ?></div>
				<div class="webphn-post-nav-next"><?php next_post_link( '<span>Bài tiếp theo</span>%link' ); ?></div>
			</nav>

			<aside class="webphn-article-cta">
				<div>
					<span class="webphn-insights-eyebrow"><span aria-hidden="true">✳</span> CẦN ĐỒNG HÀNH TRIỂN KHAI?</span>
					<h2>Biến ý tưởng thành trải nghiệm số khác biệt.</h2>
					<p>Chia sẻ bài toán thương hiệu hoặc website bạn đang ấp ủ — đội ngũ WEBPHN sẽ đề xuất hướng tiếp cận phù hợp nhất.</p>
				</div>
				<a class="webphn-btn-gold" href="<?php echo esc_url( home_url( '/#contact' ) ); ?>" data-magnetic="0.25" data-cursor="BRIEF">Bắt đầu dự án <span>✳</span></a>
			</aside>
		</div>
	</article>
<?php endwhile; ?>
</main>
<?php get_footer(); ?>
