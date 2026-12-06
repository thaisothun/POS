const option = {
  year: 'numeric', 
  month: 'long', 
  day: 'numeric', 
  hour: 'numeric', 
  minute: 'numeric',   
};

const formatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const now = new Date()
const current_day = String(now.getDate()).padStart(2, '0');
const current_month = String(now.getMonth() + 1).padStart(2, '0');
const current_year = now.getFullYear()
const start_date = document.getElementById('start_date')
const end_date = document.getElementById('end_date')
start_date.value = `${current_year}-${current_month}-01`
end_date.value = `${current_year}-${current_month}-${current_day}`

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

start_date.addEventListener('change', ()=>{
    const current_date = new Date(`${current_year}-${current_month}-${current_day}`);
    if (new Date(start_date.value) > current_date){
        Swal.fire({
            title: "Delivery Report By Courier",
            text: "Selected date can not after current date",
            icon: "error"
            });
            window.addEventListener('click', ()=>{
                    location.reload()
                } )
    }})

end_date.addEventListener('change', ()=>{
    const from_date_selected = new Date(start_date.value)
    if (new Date(end_date.value) < from_date_selected){
        Swal.fire({
            title: "Delivery Report By Courier",
            text: "Selected date can not before start date",
            icon: "error"
            });
            window.addEventListener('click', ()=>{
                    location.reload()
                } )
    }})

async function sale_transaction_report(start_date, end_date, path){
    const courier = document.getElementById('selection').children[1].value
    const store = document.getElementById('selection_store')
    if(store){
         if(!store.children[1].value){
            Swal.fire({
            title: "Delivery Report By Courier",
            text: "Store can not be blanked!",
            icon: "error"
            });
            return
            }
        }
    document.getElementById('from_date').innerHTML = start_date.value
    document.getElementById('to_date').innerHTML = end_date.value
    data_send = {start_date : start_date.value, end_date : end_date.value, courier: courier}
    try {
        const response = await fetch(path, {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
            },
        body: JSON.stringify(data_send)
        });
        if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            const table_content = document.getElementById('table_content')
            console.log(data)
            if (data['items']['message']){
                Swal.fire({
                title: "Delivery Report By Courier",
                text: data['items']['message'],
                icon: "error"
                });
                table_content.replaceChildren()
                return
            } else{
            table_content.replaceChildren()     
            data['items'].forEach(item=>{
                var name = ''
                if (item.courier__type=='Company'){
                    name = `<td>${item.courier__courier_company__name}</td>`
                    }
                if (item.courier__type =='Personal'){
                    name = `<td>${item.courier__courier_personal__first_name} ${item.courier__courier_personal__last_name}`
                    }
                
                const html = `  <tr>
                                    <td>${item.picked_up_at}</td>
                                    ${name}
                                    <td>${item.tracking_number}</td>
                                    <td>${item.sale__store__name}</td>
                                    <td>${item.sale__invoice_number}</td>
                                    <td>${item.sale__net_amount}</td>
                                    <td>${item.full_name}</td>
                                    <td>${item.sale__customer__phone_number1}</td>
                                    <td>${item.sale__customer__address}</td>
                                    <td>${item.status}</td>
                                    <td>${item.delivered_at}</td>
                                    <td></td>
                                </tr>                
                             `
                table_content.insertAdjacentHTML("beforeend", html);       
            })
            const html = `<tr>
                            <td>Total Packages</td>
                            <td>${data['total']['total_package']}</td>
                            <td></td>
                            <td></td>
                            <td>Total Amount </td>
                            <td>${Number(data['total']['total_amount']).toFixed(2)}</td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                          </tr>`
            table_content.lastElementChild.insertAdjacentHTML("afterend", html);
            const note = document.getElementById('note')
            console.log(note)
            note.replaceChildren()
            const html1 = `
                            <div>
                                <p>Delivered Packages: <span>${data['total_delivery']['total_package']}</span></p>
                                <p>Canceled Packages: <span>${data['total_cancelled']['total_package']}</span></p>
                                <p>Pending Packages: <span>${data['total_pending']['total_package']}</span></p>
                            </div>
                            <div>
                                <p>Total Amount: <span>${Number(data['total_delivery']['total_amount']).toFixed(2)}</span></p>
                                <p>Total Amount: <span>${Number(data['total_cancelled']['total_amount']).toFixed(2)}</span></p>
                                <p>Total Amount: <span>${Number(data['total_pending']['total_amount']).toFixed(2)}</span></p>
                            </div>
                          `
            note.insertAdjacentHTML("beforeend", html1);}
            
        } catch (error) {
        console.error('Fetch error:', error);}
}

async function sale_transaction_report_excel(start_date, end_date, path){
    const payment_method = document.getElementById('selection').children[1].value
    const table_content = document.getElementById('table_content')
    if (!table_content || table_content.rows.length == 0){
        Swal.fire({
            title: "Delivery Report By Courier",
            text: "Please click generate report first!",
            icon: "error"
            });
            return
        }
    if(!payment_method){
        Swal.fire({
            title: "Delivery Report By Courier",
            text: "Courier can not be blanked!",
            icon: "error"
            });
            return
        }
    data_send = {start_date : start_date.value, end_date : end_date.value, courier:payment_method}
    document.getElementById('from_date').innerHTML = start_date.value
    document.getElementById('to_date').innerHTML = end_date.value
    try {
        const response = await fetch(path, {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
            },
        body: JSON.stringify(data_send)
        });
        if (!response.ok) throw new Error('Network response was not ok');
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `delivery_report_by_courier_generated_${now.toLocaleString()}.xlsx`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
        console.error('Fetch error:', error);}
}

document.getElementById('generate').addEventListener('click', ()=>{
    sale_transaction_report(start_date, end_date, '/report_management/generate-report/delivery-by-courier/generate/')})

document.getElementById('excel').addEventListener('click', ()=>{
    sale_transaction_report_excel(start_date, end_date, '/report_management/generate-report/delivery-by-courier/excel/')})

const store_input =document.getElementById('selection_store')
    if(store_input){
    store_input.addEventListener('change', (e)=>{
    async function get_store_courier(){
        id = e.target.value
        try {
            const response = await fetch(`/report_management/generate-report/delivery-by-courier/store-courier/${id}/`, {
            method: 'POST',
            headers: {
                'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
                },
            body: JSON.stringify(id)
            });
            if (!response.ok) throw new Error('Network response was not ok');
                const data = await response.json();
                const courier_option = document.getElementById('selection')
                courier_option.children[1].disabled = false
                courier_option.children[1].innerHTML = ''
                data.forEach((item)=>{
                    const option = new Option(item.courier_name, item.value)
                    courier_option.children[1].add(option)
                })
            } catch (error) {
            console.error('Fetch error:', error);}
        }
    get_store_courier()
})}

