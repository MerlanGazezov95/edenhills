<?php
/*
Template Name: Thank you
*/
get_header();
?>
<main class="thank-you-page" style="min-height: 80vh; display: flex; align-items: center; justify-content: center;">
    <div class="container">
        <?php
        // Стандартный вывод содержимого страницы
        while ( have_posts() ) : the_post();
            the_content();
        endwhile;
        ?>
    </div>
</main>
<?php get_footer(); ?>