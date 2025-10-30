$(document).ready(function() {
    // Handle toggle categories button click
    $('#toggleCategories').click(function() {
        // Get the row containing the categories
        const categoriesRow = $('.category-item').closest('.row');
        
        // Check if categories are visible
        if (categoriesRow.is(':visible')) {
            // If visible, fade out
            categoriesRow.fadeOut();
            $(this).text('Hiện danh mục sản phẩm');
        } else {
            // If hidden, fade in
            categoriesRow.fadeIn();
            $(this).text('Ẩn danh mục sản phẩm');
        }
    });
});