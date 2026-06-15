$(document).ready(function () {
    $('#popup-menu').on('click', function () {
        $('#navigation').addClass('open');
        $('#close-button').addClass('open');
    });

    $('#close-button').on('click', function () {
        $('#navigation').toggleClass('open');
        $('#close-button').toggleClass('open');
    });

    $('#navigation').on('click', function () {
        $('#navigation').toggleClass('open');
        $('#close-button').toggleClass('open');
    });

    $('.item-img-link').magnificPopup(
        {type: 'image'}
    );

    $('.slider-container').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        arrows: true,
        speed: 300,
        autoplay: false,
        responsive: [
            {
                breakpoint: 1230,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 790,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                }
            }
        ]
    });

    $(".year").text(new Date().getFullYear())

    let formButton = $("#form-button");
    $("#loader").hide();
    let product = $("#product");
    let nameInput = $("#name-input");
    let phone = $("#phone");
    let err = false
    let fieldAlert = $(".filedAlert");
    fieldAlert.hide();
    formButton.click(function (e) {
            $("#loader").show();
            e.preventDefault();
            product.removeClass("empty");
            nameInput.removeClass("empty");
            phone.removeClass("empty");
            fieldAlert.hide();


            if (!nameInput.val()) {
                product.addClass("empty");
                product.next().show();
                err = true;
            }
            if (!nameInput.val()) {
                nameInput.addClass("empty");
                nameInput.next().show();
                err = true;
            }
            if (!phone.val()) {
                phone.addClass("empty");
                phone.next().show();
                err = true;
            } else {
                err = false;
            }

            if (err) {
                $("#loader").hide();
            }


            if (!err) {
                $("#loader").hide();
                $.ajax({
                    method: "POST",
                    url: "https://testologia.ru/checkout",
                    data: {product: nameInput.val(), name: nameInput.val(), phone: phone.val()}
                })
                    .done(function (msg) {
                        if (msg.success) {
                            console.log('успешно')

                            setTimeout(() => {
                                $(".order-form_input-dataContainer").hide();
                            }, 230)
                            $(".order-form_input-dataContainer").addClass('animate__animated animate__fadeOutRightBig');
                            $("#order")[0].reset();


                            setTimeout(() => {
                                $("#afterOrder").css("display", "block");
                            }, 230)
                            $("#afterOrder").addClass('animate__animated animate__fadeInRightBig');

                            setTimeout(() => {
                                $("#afterOrder").css("display", "none");
                                $(".order-form_input-dataContainer").show();
                                $(".order-form_input-dataContainer").removeClass('animate__animated animate__fadeOutRightBig');
                                $(".order-form_input-dataContainer").addClass('animate__animated animate__fadeInRightBig');
                            }, 4000)


                        } else {
                            console.log("не успешно");
                            alert("Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ");
                        }

                    })
            }
        }
    )

    $("#malina").click(function () {
        $("#product").val("Макарун с малиной")
        setTimeout(function () {
            $("#product").css('transform', "scale(1.02)")
        }, 300)
        setTimeout(function () {
            $("#product").css('transform', "scale(1)")
        }, 500)
    })
    $("#mango").click(function () {
        $("#product").val("Макарун с манго")
        setTimeout(function () {
            $("#product").css('transform', "scale(1.02)")
        }, 300)
        setTimeout(function () {
            $("#product").css('transform', "scale(1)")
        }, 500)
    })
    $("#malina2").click(function () {
        $("#product").val("Макарун с малиной")
        setTimeout(function () {
            $("#product").css('transform', "scale(1.02)")
        }, 300)
        setTimeout(function () {
            $("#product").css('transform', "scale(1)")
        }, 500)
    })
    $("#vanil").click(function () {
        $("#product").val("Пирог с ванилью")
        setTimeout(function () {
            $("#product").css('transform', "scale(1.02)")
        }, 300)
        setTimeout(function () {
            $("#product").css('transform', "scale(1)")
        }, 500)
    })
    $("#fistashki").click(function () {
        $("#product").val("Пирог с фисташками")
        setTimeout(function () {
            $("#product").css('transform', "scale(1.02)")
        }, 300)
        setTimeout(function () {
            $("#product").css('transform', "scale(1)")
        }, 500)
    })


});