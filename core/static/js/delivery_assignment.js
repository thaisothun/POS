const option = {
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',   
};

const now = new Date();

document.getElementById('date').innerHTML = `Date: ${now.toLocaleString('en-us',option).replace(' at ', ', ')} Time: ${now.toLocaleTimeString()}`
document.getElementById('report_date').innerHTML = `as at ${now.toLocaleString('en-us',option).replace(' at ', ', ')}`
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

async function get_courier(id){
    try {
        const response = await fetch(`/delivery-assignment/get-courier/${id}/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
            },
        body: ''
        });
        
        if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            data['item'].forEach((item)=>{
                document.getElementById('courier_profile_photo').setAttribute('src', `${media_url}/${item.profile_photo}`)
                if (item.type == 'Company'){
                    document.getElementById('courier_name').innerHTML = item.courier_company__name
                }
                if (item.type == 'Personal'){
                    document.getElementById('courier_name').innerHTML = `${item.courier_personal__first_name} ${item.courier_personal__last_name}  `
                }
                document.getElementById('courier_phone_number').innerHTML = `Phone Number : ${item.phone_number?.match(/.{1,3}/g).join(' ')}`
                document.getElementById('courier_mail').innerHTML = `E-mail : ${item.mail}`
                
            })
            if (data['item_amount'].length == 0){
                document.getElementById('courier_package').innerHTML = ''
                document.getElementById('courier_amount').innerHTML = ''
                }
            
            data['item_amount'].forEach((item)=>{
                if(item.total_package>0){
                document.getElementById('courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('courier_amount').innerHTML = `Total ${Number(item.total_amount).toFixed(2)}`
                }
                if(item.total_package == 0){
                document.getElementById('courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('courier_amount').innerHTML = '0.00'
                }
            })

            const table_content = document.getElementById('table_content')
            table_content.replaceChildren()

            if(data['delivery'].length > 0){
                const table_content = document.getElementById('table_content')
                table_content.replaceChildren()
                data['delivery'].forEach((item)=>{    
                    const html = `<tr>
                                    <td> ${new Date(item.picked_up_at).toLocaleString('en-us',option).replace(' at ', ', ')} </td>
                                    <td> ${item.tracking_number} </td>
                                    <td> ${item.sale__store__name}
                                    <td> ${item.sale__invoice_number} </td>
                                    <td> ${item.sale__net_amount} </td>
                                    <td> ${item.full_name} </td>
                                    <td> ${item.sale__customer__phone_number1} </td>
                                    <td> ${item.sale__customer__address} </td>
                                    <td> ${item.status} </td>
                                    <td> ${item.delivered_at} </td>
                                    <td> <a title="Delete ${item.sale__invoice_number}" href="javascript:void(0)" id="delete" onclick="show_div('wrapper_delete_item','${item.sale__invoice_number}')" ><svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="black"><path d="m366-299.33 114-115.34 114.67 115.34 50-50.67-114-115.33 114-115.34-50-50.66L480-516 366-631.33l-50.67 50.66L430-465.33 315.33-350 366-299.33ZM267.33-120q-27 0-46.83-19.83-19.83-19.84-19.83-46.84V-740H160v-66.67h192V-840h256v33.33h192V-740h-40.67v553.33q0 27-19.83 46.84Q719.67-120 692.67-120H267.33Zm425.34-620H267.33v553.33h425.34V-740Zm-425.34 0v553.33V-740Z"/></svg></a></td>
                                </tr>
                                `
                    table_content.insertAdjacentHTML("beforeend", html)
                })}
            
    } catch (error) {
        console.error('Fetch error:', error);
}}

async function print_courier(){
    const id = document.getElementById('courier_select').children[0].value
    try {
        const response = await fetch(`/delivery-assignment/get-courier/${id}/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
            },
        body: ''
        });
        
        if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            data['item'].forEach((item)=>{
                document.getElementById('store_name').innerHTML = item.store__name
                document.getElementById('print_courier_profile_photo').setAttribute('src', `${media_url}/${item.profile_photo}`)
                if (item.type == 'Company'){
                    document.getElementById('print_courier_name').innerHTML = item.courier_company__name
                }
                if (item.type == 'Personal'){
                    document.getElementById('print_courier_name').innerHTML = `${item.courier_personal__first_name} ${item.courier_personal__last_name}  `
                }
                document.getElementById('print_courier_phone_number').innerHTML = `Phone Number : ${item.phone_number?.match(/.{1,3}/g).join(' ')}`
                document.getElementById('print_courier_mail').innerHTML = `E-mail : ${item.mail}`
                
            })
            if (data['item_amount'].length == 0){
                document.getElementById('print_courier_package').innerHTML = ''
                document.getElementById('print_courier_amount').innerHTML = ''
                }

            data['item_amount'].forEach((item)=>{
                if(item.total_package>0){
                document.getElementById('print_courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('print_courier_amount').innerHTML = `Total ${Number(item.total_amount).toFixed(2)}`
                }
                if(item.total_package == 0){
                document.getElementById('print_courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('print_courier_amount').innerHTML = '0.00'
                }
            })
            const table_content = document.getElementById('print_table_content')
            table_content.replaceChildren()

            if(data['delivery'].length > 0){
                const table_content = document.getElementById('print_table_content')
                table_content.replaceChildren()
                data['delivery'].forEach((item)=>{    
                    const html = `<tr>
                                    <td> ${new Date(item.picked_up_at).toLocaleString('en-us',option).replace(' at ', ', ')} </td>
                                    <td> ${item.tracking_number} </td>
                                    <td> ${item.sale__store__name}
                                    <td> ${item.sale__invoice_number} </td>
                                    <td> ${item.sale__net_amount} </td>
                                    <td> ${item.full_name} </td>
                                    <td> ${item.sale__customer__phone_number1} </td>
                                    <td> ${item.sale__customer__address} </td>
                                    <td> ${item.status} </td>
                                    <td> ${item.delivered_at} </td>
                                    <td> </td>
                                </tr>
                                `
                    table_content.insertAdjacentHTML("beforeend", html)
                })}
                
            data['item'].forEach((item)=>{
                const table_content = document.getElementById('print_table_content')
                console.log(item.total_amount)
                if(item.total_amount>0){
                    const html = `<tr>
                                  <td></td>
                                  <td></td>
                                  <td></td>
                                  <td> Total </td>
                                  <td> ${Number(item.total_amount).toFixed(2)} </td>
                                  <tr>
                                 `
                    table_content.lastElementChild.insertAdjacentHTML("afterend", html)
                }
            })
            window.print()
    } catch (error) {
        console.error('Fetch error:', error);
}}

document.getElementById('courier_select').children[0].addEventListener('change', (e)=>{
    const id = e.target.value
    get_courier(id)
})

const form_assign_delivery = document.querySelector('#assign_delivery')
form_assign_delivery.addEventListener('submit', async function(e){
    e.preventDefault();
    const id = document.getElementById('courier_select').children[0].value
    formdata = new FormData(form_assign_delivery)
    try {
        const response = await fetch(`/delivery-assignment/assign-delivery/`, {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
            },
        body: formdata
        });
        if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            if (data.message_error){
                Swal.fire({
                    title: "Assign Delivery",
                    text: data.message_error,
                    icon: "error",
                    confirmButtonText: 'OK',
                    returnFocus: false,
                }).then((result) => {
                if (result.isConfirmed) {
                    document.getElementById('courier_sale').children[0].value = '';
                    document.getElementById('courier_sale').children[0].focus()
                }
                });
            }
            if (data.message_sucess){
                get_courier(id)
                document.getElementById('courier_sale').children[0].value = '';
                document.getElementById('courier_sale').children[0].focus()
            }
            
    } catch (error) {
    console.error('Fetch error:', error);}
})

const form_deactivate = document.querySelector('#form_deactivate')
form_deactivate.addEventListener('submit', async function(e){
    e.preventDefault();
    const item_id = document.getElementById('product_id')
    console.log(item_id)
    id = item_id.innerHTML
    try {
        const response = await fetch(`/delivery-assignment/assign-delivery/remove/${id}/`, {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
            },
        body: id
        });
        if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            if (data.message_sucess){
                Swal.fire({
                    title: "Remove Sale Invoice",
                    text: data.message_sucess,
                    icon: "success"
                    });
                const id = document.getElementById('courier_select').children[0].value
                get_courier(id)
                document.getElementById('wrapper_delete_item').classList.toggle('show')    
            }
            if (data.message_error){
                Swal.fire({
                    title: "Remove Sale Invoice",
                    text: data.message_error,
                    icon: "error"
                    }); window.addEventListener('click', ()=>{window.location.href = '/delivery-assignment/assign-delivery/remove/'})
            }
        } catch (error) {
        console.error('Fetch error:', error);}
    })
