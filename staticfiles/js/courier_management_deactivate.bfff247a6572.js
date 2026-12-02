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

async function inventory(data) {
    const search = document.getElementById('search_box')
    if (search.value == ''){
        const status = document.getElementById(data)
        status.classList.toggle('active')
        var ab = 0
        if (status.className==`${data} active`){
            ab = 1  }
        const data_send = {sortby: data, status: ab}
        try {
            const response = await fetch('/delivery-assignment/deactivate/list/sort/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
                },
            body: JSON.stringify(data_send)
            });
            
            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.json();
            const table_content = document.getElementById('table_content')
            table_content.replaceChildren()     
            data.forEach(item=>{
                if(item.type == 'Company'){
                    const rowHTML = `<tr>
                                        <td>${ item.id }</td>
                                        <td>${ item.courier_company__name}</td>
                                        <td>${ item.store__name }</td>
                                        <td>${ item.type }</td>
                                        <td style="text-transform: none;">${ item.mail }</td>
                                        <td>${ item.phone_number }</td>
                                        <td><a title="Activate Courier ${item.id}" href="javascript:void(0)" id="activate" onclick="show_div('wrapper_delete_item','${item.id}' )" ><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M440-160v-326L336-382l-56-58 200-200 200 200-56 58-104-104v326h-80ZM160-600v-120q0-33 23.5-56.5T240-800h480q33 0 56.5 23.5T800-720v120h-80v-120H240v120h-80Z"/></svg></a></td>
                                        </tr>`;
                    table_content.insertAdjacentHTML("beforeend", rowHTML);}
                
                    if(item.type == 'Personal'){
                    const rowHTML = `<tr>
                                        <td>${ item.id }</td>
                                        <td>${ item.courier_personal__first_name} ${item.courier_personal__last_name}</td>
                                        <td>${ item.store__name }</td>
                                        <td>${ item.type }</td>
                                        <td style="text-transform: none;">${ item.mail }</td>
                                        <td>${ item.phone_number }</td>
                                        <td><a title="Activate Courier ${item.id}" href="javascript:void(0)" id="activate" onclick="show_div('wrapper_delete_item','${item.id}' )" ><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M440-160v-326L336-382l-56-58 200-200 200 200-56 58-104-104v326h-80ZM160-600v-120q0-33 23.5-56.5T240-800h480q33 0 56.5 23.5T800-720v120h-80v-120H240v120h-80Z"/></svg></a></td>
                                        </tr>`;
                    table_content.insertAdjacentHTML("beforeend", rowHTML);}    
            })
                    
        } catch (error) {
            console.error('Fetch error:', error);
        }
    } if (search.value){
        const status = document.getElementById(data)
        status.classList.toggle('active')
        var ab = 0
        if (status.className==`${data} active`){
            ab = 1  }
        const data_send = {search_text: search.value, status: ab, sortby: data}
        try {
            const response = await fetch('/delivery-assignment/deactivate/list/search/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
                },
            body: JSON.stringify(data_send)
            });
            
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            const table_content = document.getElementById('table_content')
            table_content.replaceChildren()     
            data.forEach(item=>{
                if(item.type == 'Company'){
                    const rowHTML = `<tr>
                                        <td>${ item.id }</td>
                                        <td>${ item.courier_company__name}</td>
                                        <td>${ item.store__name }</td>
                                        <td>${ item.type }</td>
                                        <td style="text-transform: none;">${ item.mail }</td>
                                        <td>${ item.phone_number }</td>
                                        <td><a title="Activate Courier ${item.id}" href="javascript:void(0)" id="activate" onclick="show_div('wrapper_delete_item','${item.id}' )" ><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M440-160v-326L336-382l-56-58 200-200 200 200-56 58-104-104v326h-80ZM160-600v-120q0-33 23.5-56.5T240-800h480q33 0 56.5 23.5T800-720v120h-80v-120H240v120h-80Z"/></svg></a></td>
                                        </tr>`;
                    table_content.insertAdjacentHTML("beforeend", rowHTML);}
                
                    if(item.type == 'Personal'){
                    const rowHTML = `<tr>
                                        <td>${ item.id }</td>
                                        <td>${ item.courier_personal__first_name} ${item.courier_personal__last_name}</td>
                                        <td>${ item.store__name }</td>
                                        <td>${ item.type }</td>
                                        <td style="text-transform: none;">${ item.mail }</td>
                                        <td>${ item.phone_number }</td>
                                        <td><a title="Activate Courier ${item.id}" href="javascript:void(0)" id="activate" onclick="show_div('wrapper_delete_item','${item.id}' )" ><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M440-160v-326L336-382l-56-58 200-200 200 200-56 58-104-104v326h-80ZM160-600v-120q0-33 23.5-56.5T240-800h480q33 0 56.5 23.5T800-720v120h-80v-120H240v120h-80Z"/></svg></a></td>
                                        </tr>`;
                    table_content.insertAdjacentHTML("beforeend", rowHTML);}   
            })
                    
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }
}

const search = document.getElementById('search_box')
search.addEventListener('input', (event)=>{
    inventory('id')
})

const form_activate = document.querySelector('#form_activate')
form_activate.addEventListener('submit', async function(e){
    e.preventDefault();
    const item_id = document.getElementById('product_id')
    id = item_id.innerHTML
    try {
        const response = await fetch(`/delivery-assignment/deactivate/list/activate/${id}/`, {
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
                    title: "Activate Courier",
                    text: data.message_sucess,
                    icon: "success"
                    }); window.addEventListener('click', ()=>{window.location.href = '/delivery-assignment/deactivate/list/'})
            }
            if (data.message_error){
                Swal.fire({
                    title: "Activate Courier",
                    text: data.message_error,
                    icon: "error"
                    }); window.addEventListener('click', ()=>{window.location.href = '/delivery-assignment/deactivate/list/'})
            }
        } catch (error) {
        console.error('Fetch error:', error);}
    })