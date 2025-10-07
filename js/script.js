const burgerMenu = () => {
    const burgerBtn = document.querySelector('.burger__btn'),
       burgerContent = document.querySelector('.burger__content'),
       crossBtn = document.querySelector('.burger__cross')

        burgerBtn.addEventListener('click', () => {
            burgerContent.classList.add('active')
        })

        crossBtn.addEventListener('click', () => {
            burgerContent.classList.remove('active')
        })
}

const showBeachPopup = () => {
    const overlay = document.querySelector('.overlay');
    const openBtns = document.querySelectorAll('[data-beach]');
    const popups = document.querySelectorAll('.popup-beach');
    const closeBtns = document.querySelectorAll('.popup-beach__cross');

    openBtns.forEach(trigger => {
        trigger.addEventListener('click', () => {

            const popupId = trigger.getAttribute('data-beach');

            popups.forEach(popup => popup.classList.remove('active'));

            const popupToShow = document.querySelector(`.popup-beach[data-beach="${popupId}"]`);
            if (popupToShow) {
                popupToShow.classList.add('active');
                overlay.classList.add('active');
                document.body.classList.add('lock');
            }
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        });
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        }
    });
};

const showSalePopup = () => {
    const overlay = document.querySelector('.overlay');
    const openBtns = document.querySelectorAll('[data-sale]');
    const popups = document.querySelectorAll('.popup-object');
    const closeBtns = document.querySelectorAll('.popup-object__cross');

    openBtns.forEach(trigger => {
        trigger.addEventListener('click', () => {

            const popupId = trigger.getAttribute('data-sale');

            popups.forEach(popup => popup.classList.remove('active'));

            const popupToShow = document.querySelector(`.popup-object[data-sale="${popupId}"]`);

            if (popupToShow) {
                popupToShow.classList.add('active');
                overlay.classList.add('active');
                document.body.classList.add('lock');
            }
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        });
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        }
    });
};

const showRentPopup = () => {
    const overlay = document.querySelector('.overlay');
    const openBtns = document.querySelectorAll('[data-rent]');
    const popups = document.querySelectorAll('.popup-object');
    const closeBtns = document.querySelectorAll('.popup-object__cross');

    openBtns.forEach(trigger => {
        trigger.addEventListener('click', () => {

            const popupId = trigger.getAttribute('data-rent');

            popups.forEach(popup => popup.classList.remove('active'));

            const popupToShow = document.querySelector(`.popup-object[data-rent="${popupId}"]`);

            if (popupToShow) {
                popupToShow.classList.add('active');
                overlay.classList.add('active');
                document.body.classList.add('lock');
            }
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        });
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        }
    });
};

const switchSlider = () => {
    const saleBtn = document.querySelector('.object__btn--sale')
    const rentBtn = document.querySelector('.object__btn--rent')
    const saleSlider = document.querySelector('.slider-sale')
    const rentSlider = document.querySelector('.slider-rent')

    saleBtn.addEventListener('click', () => {
        saleBtn.classList.add('object__btn--active')
        rentBtn.classList.remove('object__btn--active')
        saleSlider.classList.add('slider-active')
        rentSlider.classList.remove('slider-active')
    })

    rentBtn.addEventListener('click', () => {
        rentBtn.classList.add('object__btn--active')
        saleBtn.classList.remove('object__btn--active')
        saleSlider.classList.remove('slider-active')
        rentSlider.classList.add('slider-active')
    })
}

const sliderSale = () => {
    const swiper = new Swiper('.mySwiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        initialSlide: 0,
        spaceBetween: 60,
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 1.5,
            slideShadows: false,
        },
        speed: 600,
        navigation: {
            nextEl: '.swiper-button-next-sale',
            prevEl: '.swiper-button-prev-sale',
        }
    });
}

const sliderRent = () => {
    const swiper = new Swiper('.mySwiper-rent', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        initialSlide: 0,
        spaceBetween: 60,
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 1.5,
            slideShadows: false,
        },
        speed: 600,
        navigation: {
            nextEl: '.swiper-button-next-rent',
            prevEl: '.swiper-button-prev-rent',
        }
    });
}

const updateSlider = () => {
    document.querySelector('.object__btn--rent').addEventListener('click', function() {
        setTimeout(() => {
            const swiper = document.querySelector('.mySwiper-rent').swiper;
            if (swiper) swiper.update();
        }, 100);
    });
}

const openFaq = () => {
    const openBtn = document.querySelectorAll('.faq__header')
    
    openBtn.forEach(item => {
        item.addEventListener('click', () => {
            const faqItem = item.parentElement;
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!isActive) {
                faqItem.classList.add('active');
            } else {
                faqItem.classList.remove('active');
            }
        })
    })
}

const animateFaqOnScroll = () => {
    const faqItems = document.querySelectorAll('.faq__item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    faqItems.forEach(item => {
        observer.observe(item);
    });
}

const animateMeOnScroll = () => {
    const isMobile = window.innerWidth <= 1000;
    
    if (isMobile) {
        const meWrapper = document.querySelector('.me__wrapper');
        meWrapper.classList.add('animated');
        return;
    }
    
    const meSection = document.querySelector('.me');
    const meWrapper = document.querySelector('.me__wrapper');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                meWrapper.classList.add('animated');
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });

    observer.observe(meSection);
}

const form = () => {
    let selector = document.querySelector("#tel")
    let im = new Inputmask("+7 (999) 999-99-99")
    im.mask(selector)

    let validation = new JustValidate("form")

    validation.addField("#name", [
        {
            rule: "required",
            errorMessage: "Как к вам обращаться?"
        },
        {
            rule: "minLength",
            value: 2,
            errorMessage: "Минимум 2 символа!"
        }
    ]).addField("#tel", [
    {
        validator: (value) => {
        const phone = selector.inputmask.unmaskedvalue()
        return Boolean(Number(phone) && phone.length > 0)
        },
        errorMessage: 'Введите телефон'
    },
    {
        validator: (value) => {
        const phone = selector.inputmask.unmaskedvalue()
        return Boolean(Number(phone) && phone.length === 10)
        },
        errorMessage: 'Введите телефон полностью'
    }
    ]).addField("#messenger", [
    {
        validator: (value) => {
            return value !== "" && value !== null;
        },
        errorMessage: "Выберите мессенджер"
    }
    ]).onSuccess(async function() {
        let data = {
            name: document.getElementById("name").value,
            tel: document.getElementById("tel").value,
            msg: document.getElementById("messenger").value
        }

        let response = await fetch("mail.php", {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            }
        })

        let result = await response.text()
        
        alert(result)
    })
}

window.addEventListener('DOMContentLoaded', () => {
    burgerMenu()
    showBeachPopup()
    switchSlider()
    sliderSale()
    sliderRent()
    updateSlider()
    showSalePopup()
    showRentPopup()
    openFaq()
    animateFaqOnScroll()
    form()
    animateMeOnScroll()
})
