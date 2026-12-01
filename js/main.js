$(function () {
    $("#category-filter").selectmenu({
        width: 170,
        change: function (event, ui) {
            var selected = ui.item.value;

            if (selected === "all") {
                $(".section-block").show();
            } else {
                $(".section-block").hide();
                $('.section-block[data-category="' + selected + '"]').show();
            }
        }
    });

    $("#card-size-slider").slider({
        min: 170,
        max: 340,
        value: 250,
        step: 10,
        slide: function (event, ui) {
            $("#card-size-label").text(ui.value);
            $(".artwork-card").css("width", ui.value + "px");
        }
    });

    $("#artwork-dialog").dialog({
        autoOpen: false,
        modal: true,
        width: 420,
        maxWidth: 600,
        buttons: {
            "Закрити": function () {
                $(this).dialog("close");
            }
        }
    });

    $(".artwork-card").on("click", function () {
        var title = $(this).data("title");
        var imgSrc = $(this).data("img");

        $("#dialog-artwork-img").attr({
            src: imgSrc,
            alt: title
        });
        $("#dialog-artwork-caption").text(title);

        $("#artwork-dialog")
            .dialog("option", "title", title)
            .dialog("open");
    });
});