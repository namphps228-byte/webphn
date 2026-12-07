<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
?>
<!doctype html>
<html <?php language_attributes(); ?> class="webphn-document webphn-services-document<?php echo is_admin_bar_showing() ? ' webphn-admin-visible' : ''; ?>">
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="theme-color" content="#000000">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'webphn-services-page' ); ?>>
<?php wp_body_open(); ?>
<div id="webphn-app" data-webphn-view="services">
