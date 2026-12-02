localStorage.removeItem('sale_received');
localStorage.removeItem('sale_return');
localStorage.removeItem('sale_pending');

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

function submit(){     
    let sale_received = JSON.parse(localStorage.getItem('sale_received'));
    let sale_return = JSON.parse(localStorage.getItem('sale_return'));
    let sale_pending = JSON.parse(localStorage.getItem('sale_pending'));
    data_send = {sale_received: sale_received, sale_return: sale_return, sale_pending : sale_pending}
    async function send_get_data() {
        try {
            const response = await fetch('/delivery-assignment/reconciliation/update-sale/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken') // Embedded directly in a Django template
                },
            body: JSON.stringify(data_send)
            });
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            if (data['message_sucess']){
                Swal.fire({
                    title: "Reconciliation",
                    text: data['message_sucess'],
                    icon: "success",
                    confirmButtonText: "Ok",
                    }).then(() => { window.location.href = '/delivery-assignment/reconciliation/'})    
            }
            if (data['message_error']){
                Swal.fire({
                    title: "Reconciliation",
                    text: data['message_error'],
                    icon: "error"
                    }); 
            }
            } catch (error) {
            console.error('Fetch error:', error);}
        }
    
    Swal.fire({
        title: 'Reconciliation',
        icon: 'warning',
        text: 'Please make sure to print the report keep as your record!',
        confirmButtonText: 'Ok'
        }).then((result)=>{
            if (result.isConfirmed){
            setTimeout(() => {
                print_courier();
                }, 300);
            window.addEventListener('afterprint', ()=>{send_get_data()})
        }})  
}

function balance(){
    let sale_received = JSON.parse(localStorage.getItem('sale_received'));
    let sale_return = JSON.parse(localStorage.getItem('sale_return'));
    let sale_pending = JSON.parse(localStorage.getItem('sale_pending'));
    let sale_cash = sale_received.filter(sale => sale.paid_by == 'Cash');
    let sale_bank = sale_received.filter(sale => sale.paid_by == 'Bank Transfer');
    let sale_pending_amount = sale_pending.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_received_amount = sale_received.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_return_amount = sale_return.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let total_amount = Number(document.getElementById('total_amount').innerHTML).toFixed(2)
    let balance = total_amount - sale_received_amount - sale_pending_amount - sale_return_amount                                         
    let sale_cash_amount = sale_cash.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_bank_amount = sale_bank.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)    
    document.getElementById('received_amount').innerHTML = `: ${sale_received_amount}`
    document.getElementById('pending_amount').innerHTML = `: ${sale_pending_amount}`
    document.getElementById('return_amount').innerHTML = `: ${sale_return_amount}`
    document.getElementById('balance').innerHTML = balance.toFixed(2)
    document.getElementById('received_method').innerHTML = `Cash : ${sale_cash_amount} and Bank : ${sale_bank_amount}`
    const paid_by_a = ()=>{
        const dropdowns = Array.from(document.querySelectorAll('.paid_by:not(:disabled)'));
        return dropdowns.some(dropdown => dropdown.value.trim() === "");
        }
    if (balance == 0 && !paid_by_a()){
        const btn = document.getElementById('submit_btn')
        btn.replaceChildren()
        const html = `<a href="javascript:void(0)" onclick="submit()" style="all:unset; display: inline-block; cursor: pointer; background-color: var(--accent-color); padding: 5px 15px; border-radius: 5px; color: whitesmoke;" id="add"><svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#FFFFFF"><path d="M723.33-160v-130h-130v-66.67h130v-130H790v130h130V-290H790v130h-66.67Zm-616.66 40q-27 0-46.84-19.83Q40-159.67 40-186.67v-596.66q0-27 19.83-46.84Q79.67-850 106.67-850h596.66q27 0 46.84 19.83Q770-810.33 770-783.33v230h-66.67V-650H106.67v463.33h550V-120h-550Zm0-596.67h596.66v-66.66H106.67v66.66Zm0 0v-66.66 66.66Z"/></svg> Submit </a>`
        btn.insertAdjacentHTML("beforeend", html)
    } else {
        const btn = document.getElementById('submit_btn')
        btn.replaceChildren()
    } 
}

function print_balance(){
    let sale_received = JSON.parse(localStorage.getItem('sale_received'));
    let sale_return = JSON.parse(localStorage.getItem('sale_return'));
    let sale_pending = JSON.parse(localStorage.getItem('sale_pending'));
    let sale_cash = sale_received.filter(sale => sale.paid_by == 'Cash');
    let sale_bank = sale_received.filter(sale => sale.paid_by == 'Bank Transfer');
    let sale_pending_amount = sale_pending.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_received_amount = sale_received.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_return_amount = sale_return.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let total_amount = Number(document.getElementById('total_amount').innerHTML).toFixed(2)
    let balance = total_amount - sale_received_amount - sale_pending_amount - sale_return_amount                                         
    let sale_cash_amount = sale_cash.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)
    let sale_bank_amount = sale_bank.reduce((sum, item) => sum + Number(item.amount), 0).toFixed(2)    
    document.getElementById('print_received_amount').innerHTML = `: ${sale_received_amount}`
    document.getElementById('print_pending_amount').innerHTML = `: ${sale_pending_amount}`
    document.getElementById('print_return_amount').innerHTML = `: ${sale_return_amount}`
    document.getElementById('print_balance').innerHTML = balance.toFixed(2)
    document.getElementById('print_received_method').innerHTML = `Cash : ${sale_cash_amount} and Bank : ${sale_bank_amount}`
}

async function get_courier(id){
    try {
        const response = await fetch(`/delivery-assignment/reconciliation/get-courier/${id}/`, {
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
                document.getElementById('total_amount').innerHTML = ''
                }

            data['item_amount'].forEach((item)=>{
                if(item.total_package>0){
                document.getElementById('courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('courier_amount').innerHTML = `Total ${Number(item.total_amount).toFixed(2)}`
                document.getElementById('total_amount').innerHTML = `${Number(item.total_amount).toFixed(2)}`
                }
                if(item.total_package == 0){
                document.getElementById('courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('courier_amount').innerHTML = '0.00'
                document.getElementById('total_amount').innerHTML = '0.00'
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
                                    <td> <input type="radio" name="${item.sale__invoice_number}" value="pending"> </td>
                                    <td> <input type="radio" name="${item.sale__invoice_number}" value="return"> </td>
                                    <td> <input type="radio" name="${item.sale__invoice_number}" value="received"> </td>
                                    <td> 
                                        <select class="paid_by" disabled id='paid_by_${item.sale__invoice_number}' name="paid_by" required>
                                            <option value="" >--Select Paid By--</option>
                                            <option value="Cash">Cash</option>
                                            <option value="Bank Transfer">Bank Transfer</option>
                                        </select>
                                    </td>
                                </tr>
                                `
                    table_content.insertAdjacentHTML("beforeend", html)
                    const radio_buttons = document.querySelectorAll(`input[name="${item.sale__invoice_number}"]`)
                    radio_buttons.forEach((radio)=>{
                        radio.addEventListener('change', (e)=>{
                            const btn = document.getElementById('submit_btn')
                            btn.replaceChildren()
                            if (e.target.value == 'received'){
                                let sale_received = JSON.parse(localStorage.getItem('sale_received')) || [];
                                let sale_return = JSON.parse(localStorage.getItem('sale_return')) || [];
                                let sale_pending = JSON.parse(localStorage.getItem('sale_pending')) || [];
                                var paid_by = document.getElementById(`paid_by_${item.sale__invoice_number}`)
                                if (paid_by.disabled){
                                    paid_by.disabled = false
                                    paid_by.addEventListener('change', (e)=>{
                                        const existingDataReceive = sale_received.find(sale => sale.sale_invoice === item.sale__invoice_number);
                                        if (existingDataReceive) {
                                            existingDataReceive.paid_by = e.target.value;
                                        } else {
                                        sale_received.push({ sale_invoice: item.sale__invoice_number, paid_by : e.target.value, amount : item.sale__net_amount});
                                        }
                                        localStorage.setItem('sale_received', JSON.stringify(sale_received));
                    
                                        sale_return = sale_return.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                        localStorage.setItem('sale_return', JSON.stringify(sale_return));

                                        sale_pending = sale_pending.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                        localStorage.setItem('sale_pending', JSON.stringify(sale_pending));

                                        balance()
                                    })
                                }  
                            } 

                            if (e.target.value == 'return'){
                                let sale_received = JSON.parse(localStorage.getItem('sale_received')) || [];
                                let sale_return = JSON.parse(localStorage.getItem('sale_return')) || [];
                                let sale_pending = JSON.parse(localStorage.getItem('sale_pending')) || [];
                                var paid_by = document.getElementById(`paid_by_${item.sale__invoice_number}`)
                                paid_by.disabled = true
                                paid_by.value = ''
                                const existingData = sale_return.find(sale => sale.sale_invoice === item.sale__invoice_number);
                                if (existingData) {
                                    
                                } else {
                                sale_return.push({ sale_invoice: item.sale__invoice_number, amount : item.sale__net_amount});
                                }
                                localStorage.setItem('sale_return', JSON.stringify(sale_return));
                                
                                sale_received = sale_received.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                localStorage.setItem('sale_received', JSON.stringify(sale_received));

                                sale_pending = sale_pending.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                localStorage.setItem('sale_pending', JSON.stringify(sale_pending));
                                
                                balance() 
                            }

                            if (e.target.value == 'pending'){
                                let sale_received = JSON.parse(localStorage.getItem('sale_received')) || [];
                                let sale_return = JSON.parse(localStorage.getItem('sale_return')) || [];
                                let sale_pending = JSON.parse(localStorage.getItem('sale_pending')) || [];
                                var paid_by = document.getElementById(`paid_by_${item.sale__invoice_number}`)
                                paid_by.disabled = true
                                paid_by.value = ''
                                const existingData = sale_pending.find(sale => sale.sale_invoice === item.sale__invoice_number);
                                if (existingData) {
                                    
                                } else {
                                sale_pending.push({ sale_invoice: item.sale__invoice_number, amount : item.sale__net_amount});
                                }
                                localStorage.setItem('sale_pending', JSON.stringify(sale_pending));
                                
                                sale_received = sale_received.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                localStorage.setItem('sale_received', JSON.stringify(sale_received));

                                sale_return = sale_return.filter(sale => sale.sale_invoice !== item.sale__invoice_number);
                                localStorage.setItem('sale_return', JSON.stringify(sale_return));

                                balance()
                            }
                        })
                        
                    })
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
                document.getElementById('print_total_amount').innerHTML = ''
                }

            data['item_amount'].forEach((item)=>{
                if(item.total_package>0){
                document.getElementById('print_courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('print_courier_amount').innerHTML = `Total ${Number(item.total_amount).toFixed(2)}`
                document.getElementById('print_total_amount').innerHTML = `${Number(item.total_amount).toFixed(2)}`
                }
                if(item.total_package == 0){
                document.getElementById('print_courier_package').innerHTML = `${item.total_package} Packages`
                document.getElementById('print_courier_amount').innerHTML = '0.00'
                document.getElementById('total_amount').innerHTML = '0.00'
                }
            })
            const table_content = document.getElementById('print_table_content')
            table_content.replaceChildren()

            if(data['delivery'].length > 0){
                const table_content = document.getElementById('print_table_content')
                table_content.replaceChildren()
                data['delivery'].forEach((item)=>{    
                    let sale_received = JSON.parse(localStorage.getItem('sale_received'))
                    let sale_return = JSON.parse(localStorage.getItem('sale_return')) 
                    let sale_pending = JSON.parse(localStorage.getItem('sale_pending')) 
                    let sale_received_item = sale_received.filter(sale => sale.sale_invoice == item.sale__invoice_number)
                    let sale_return_item = sale_return.filter(sale => sale.sale_invoice == item.sale__invoice_number)
                    let sale_pending_item = sale_pending.filter(sale => sale.sale_invoice == item.sale__invoice_number)
                    let pending_sale = ''
                    let return_sale = ''
                    let received_sale = ''
                    let payment_method = ''
                    if (sale_received_item){
                        sale_received_item.forEach((item)=>{
                            pending_sale = ''
                            return_sale = ''
                            received_sale = 'X'
                            payment_method = item.paid_by
                        })   
                    }
                    if (sale_return_item){
                        sale_return_item.forEach((item)=>{
                            pending_sale = ''
                            return_sale = 'X'
                            received_sale = ''
                            payment_method = ''
                        })   
                    }
                    if (sale_pending_item){
                        sale_pending_item.forEach((item)=>{
                            pending_sale = 'X'
                            return_sale = ''
                            received_sale = ''
                            payment_method = ''
                        })   
                    }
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
                                    <td> ${pending_sale} </td>
                                    <td> ${return_sale}</td>
                                    <td> ${received_sale}</td>
                                    <td> ${payment_method}</td>
                                    <td> </td>
                                </tr>
                                `
                    table_content.insertAdjacentHTML("beforeend", html)
                    print_balance()
                })}
                
            data['item'].forEach((item)=>{
                const table_content = document.getElementById('print_table_content')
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

