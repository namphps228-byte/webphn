<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

get_header();
$is_insights_list = is_home() || is_archive() || is_search();
?>
<main id="webphn-main-content" class="webphn-insights-main">
<?php if ( $is_insights_list ) : ?>
	<section class="webphn-insights-hero">
		<canvas class="phn-ink" data-phn-ink="lagoon" aria-hidden="true"></canvas>
		<div class="webphn-insights-wrap">
			<p class="webphn-insights-eyebrow"><span aria-hidden="true">✳</span> INSIGHTS &amp; GÓC NHÌN AGENCY</p>
			<h1 class="webphn-insights-title">
				<?php
				if ( is_category() || is_tag() ) {
					single_term_title();
				} elseif ( is_search() ) {
					echo 'Kết quả cho: ' . esc_html( get_search_query() );
				} else {
					echo 'Tư duy thương hiệu.<br><em>Trải nghiệm số.</em>';
				}
				?>
			</h1>
			<p class="webphn-insights-lede">Ghi chép từ thực chiến thiết kế nhận diện, web tương tác 3D và chiến lược tăng trưởng số cho doanh nghiệp.</p>
		</div>
	</section>

	<section class="webphn-insights-grid-section">
		<div class="webphn-insights-wrap">
			<?php if ( have_posts() ) : ?>
				<div class="webphn-post-grid">
					<?php
					while ( have_posts() ) :
						the_post();
						$cats = get_the_category();
						$cat_name = ! empty( $cats ) ? $cats[0]->name : 'Insights';
						?>
						<article id="post-<?php the_ID(); ?>" <?php post_class( 'webphn-post-card' ); ?> data-tilt-card data-cursor="ĐỌC BÀI">
							<a class="webphn-post-card-link" href="<?php the_permalink(); ?>">
								<div class="webphn-post-thumb">
									<?php if ( has_post_thumbnail() ) : ?>
										<?php the_post_thumbnail( 'large', array( 'loading' => 'lazy' ) ); ?>
									<?php else : ?>
										<div class="webphn-post-thumb-fallback" aria-hidden="true"><span>W✳</span></div>
									<?php endif; ?>
									<span class="webphn-post-cat"><?php echo esc_html( $cat_name ); ?></span>
								</div>
								<div class="webphn-post-body">
									<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date( 'd.m.Y' ) ); ?></time>
									<h2><?php the_title(); ?></h2>
									<p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 22 ) ); ?></p>
									<span class="webphn-post-more">Đọc bài viết <i aria-hidden="true">↗</i></span>
								</div>
							</a>
						</article>
					<?php endwhile; ?>
				</div>

				<div class="webphn-pagination">
					<?php
					the_posts_pagination( array(
						'mid_size'  => 2,
						'prev_text' => '← Trước',
						'next_text' => 'Sau →',
					) );
					?>
				</div>
			<?php else : ?>
				<div class="webphn-insights-empty">
					<span class="webphn-empty-badge">JOURNAL · WEBPHN</span>
					<h2>Chuyên mục góc nhìn đang được biên tập.</h2>
					<p>Các bài phân tích chuyên sâu về thương hiệu, thiết kế website tương tác và chiến lược chuyển đổi sẽ sớm xuất bản tại đây.</p>
					<div class="webphn-empty-actions">
						<a class="webphn-btn-gold" href="<?php echo esc_url( function_exists( 'webphn_services_url' ) ? webphn_services_url() : home_url( '/' ) ); ?>" data-magnetic="0.2">Khám phá dịch vụ <span>→</span></a>
						<a class="webphn-btn-ghost" href="<?php echo esc_url( home_url( '/#contact' ) ); ?>" data-magnetic="0.2">Trao đổi dự án <span>✳</span></a>
					</div>
				</div>
			<?php endif; ?>
		</div>
	</section>
<?php else : ?>
	<section class="webphn-wp-content">
		<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
			<article id="post-<?php the_ID(); ?>" <?php post_class( 'webphn-wp-entry' ); ?>>
				<h1><?php the_title(); ?></h1>
				<div class="webphn-prose"><?php the_content(); ?></div>
				<?php wp_link_pages(); ?>
			</article>
		<?php endwhile; endif; ?>
	</section>
<?php endif; ?>
</main>
<?php get_footer(); ?>
