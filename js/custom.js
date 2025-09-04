$(document).ready(function () {

    // general logic of ajax form submit (supports files)
    $('form.general-ajax-submit').submit(function (e) {
        e.preventDefault();
        let form = $(this);
        let button = $(this).find('button[type=submit]');
        let formData = new FormData(this);
        if (button.hasClass('cursor-wait')) {
            return;
        }

        if (button.hasClass('ask')) {
            swal.fire({
                title: 'Are you sure?',
                text: "You won't be able to revert this!",
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then((result) => {
                if (result.value) {
                    ajaxSubmit(form, formData, button);
                }
            });
            return;
        }

        ajaxSubmit(form, formData, button);
    })

    // show uploaded file name
    $('.show-uploaded-file-name input').change(function () {
        let name = $(this).val().split('\\').pop();
        $(this).closest('.show-uploaded-file-name').find('.custom-file-label').text(name);
    })

    // show uploaded file preview
    $('.show-uploaded-file-preview input').change(function () {
        const [file] = this.files;
        if (file) {
            let el = $(this).closest('.show-uploaded-file-preview').find('.custom-file-preview');
            el.removeClass('d-none');
            el.attr('src', URL.createObjectURL(file));
        }
    })

    // trigger element by click manuly
    $('[data-trigger]').click(function () {
        $($(this).data('trigger')).trigger('click');
    })

    // copy text
    $('[data-copy]').click(function (e) {
        e.preventDefault();
        let text = $($(this).data('copy')).text();
        let message = $(this).data('message');
        var dummy = document.createElement("textarea");
        document.body.appendChild(dummy);
        dummy.value = text;
        dummy.select();
        document.execCommand("copy");
        document.body.removeChild(dummy);
        Toast.fire({
            icon: 'success',
            title: message ?? 'Copied successfully'
        });
    })
});

function ajaxSubmit(form, formData, button, successCallback=null) {
    $('.input-error').empty();
    button.addClass('cursor-wait');
    $.ajax({
        url: form.attr('action'),
        type: form.attr('method'),
        data: formData,
        cache: false,
        contentType: false,
        processData: false,
        success: (response) => {
            $(".loader_outer").remove();
            if (successCallback) {
                successCallback(response);
                return;
            } else {
                button.removeClass('cursor-wait');
                showServerSuccess(response);
            }
        },
        error: function (response) {
        	$(".loader_outer").remove();
            button.removeClass('cursor-wait');
            showServerError(response);
        }
    });
}

// flash notification
const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
});

// general error logic, after ajax form submit been processed
function showServerError(response, errorsWraper=null) {
    let r = response.responseJSON ?? JSON.parse(response.responseText)
    if (response.status == 422) {
        for ([field, value] of Object.entries(r.errors)) {
            field = field.replaceAll('.', '\\.');
            let errorText = '';
            let es = `.input-error[data-input=${field}]`;
            errorsWraper = errorsWraper ? errorsWraper : $(document);
            let errorElement = errorsWraper.find(es);
            errorElement = errorElement.length ? errorElement : $(`.input-error[data-input="${field}[]"]`);
            errorElement = errorElement.length ? errorElement : $(`[name=${field}]`).closest('.form-group').find('.input-error');
            errorElement = errorElement.length ? errorElement : $(`[name="${field}[]"]`).closest('.form-group').find('.input-error');
            for (const [key, error] of Object.entries(value)) {
                errorText = errorText ? errorText + '<br>' + error : error;
            }
            errorElement.html(errorText);
        }
    } else if (response.error) {
        let errorText = response.errorText;
        alert(errorText);
    } else if (r.message === '333'){
        swal.fire(r.data, 'error')
    } else {
        showPopUp('', r.message, false);
    }
}

// show message depends on role and fade out it after 3 sec
function showToast(title, icon=true) {
	Toast.fire({
        icon: icon ? 'success' : 'error',
        title: title
    });
}

// show popup notification
function showPopUp(title=null, text=null, role) {
    if (title===null) {
        title = role ? 'Success' : 'Oops!';
    }
    if (text===null) {
        text = role ? '' : 'Something went wrong!';
    }
    swal.fire(title, text, role ? 'success' : 'error');
}

// general and Forms success logic, after ajax form submit been processed
function showServerSuccess(response) {
    if (response.success) {
        if (response.data?.redirect) {
            window.location.href = response.data.redirect;
        } else if (response.message) {
            showToast(response.message);
        }

    } else {
        showPopUp('Error!', response.message, false);
    }
}

//show loading unclosable popup
function loading(text = 'Request processing...') {
    swal.fire({
        title: 'Wait!',
        text: text,
        showConfirmButton: false,
        allowOutsideClick: false
    });
}

function guid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

//Sort in admin page
$(document).ready(function () {
    $('.user-sort-admin a').click(function (e) {
        e.preventDefault();
        $('.user-sort-admin a').removeClass('active');
        $(this).addClass('active');
    });
    // let status = $(this).find('span:first').text();
    // function filterUsersByStatus(status) {
    //     if (status === 'All') {
    //         $('.white-td').show();
    //         $('.gray-td').show();
    //     } else {
    //         $('.white-td').hide();
    //         $('.gray-td').hide();
    //         $('.white-td[data-status="' + status + '"]').show();
    //         $('.gray-td[data-status="' + status + '"]').show();
    //     }
    // }
    //
    // filterUsersByStatus('All');


    //Change color
    let statusMapping = {
        'Onboarded': 'success',
        'New': 'primary',
        'In Progress': 'warning',
    };

    let statusElements = document.querySelectorAll('.pill-status');

    statusElements.forEach(element => {
        const statusText = element.textContent.trim();
        if (statusMapping[statusText]) {
            element.classList.add(`pill-status-${statusMapping[statusText]}`);
        }
    });
});
