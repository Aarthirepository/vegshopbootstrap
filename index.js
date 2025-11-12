const API_URL =
  "https://crudcrud.com/api/21806f0cdf1d4a70b0339780e58ae5a3/vegshop"

const addToShop = document.getElementById('add')
 let totalveg =0

 
 window.addEventListener('DOMContentLoaded', ()=>{
    console.log('Inside dom')
    axios.get(API_URL)
    .then((res)=> {
          res.data.forEach(displayVegInfo);
    })
    .catch((err)=>{
        console.log(err)
    })
 })

addToShop.addEventListener('click', (event)=>{
    event.preventDefault()
    const name = document.getElementById('name').value 
    const price = document.getElementById('price').value 
    const quantity= document.getElementById('quantity').value
 
    console.log("name", name)
    console.log("price", price)
    console.log("quantity", quantity)
    

    const vegetables = {
        name:name,
        price:price,
        quantity:quantity
    }


    if(!vegetables.name || !vegetables.price || !vegetables.quantity){
        alert('Enter the details')
        return
    }

      axios.post(API_URL, vegetables)
      .then((res)=>{
        const veginfo= res.data
       
        document.getElementById('tot').textContent = totalveg
        displayVegInfo(veginfo)
        document.getElementById('name').value =''
        document.getElementById('price').value =''
        document.getElementById('quantity').value =''
      })
      .catch((err)=>{
        console.log(err)
      })
    
})

function displayVegInfo(veg){
 
    const  li = document.createElement('li')
    
    li.className = 'mb-2 d-flex align-items-center justify-content-center'
    li.appendChild(
        document.createTextNode(`${veg.name} Rs${veg.price} ${veg.quantity}Kg`)
    )
    
    totalveg++
    const form = document.getElementById('form')
          document.getElementById('tot').textContent= totalveg 
          
         
        const ul = document.getElementById('veglist')
          ul.className ='fw-bold'

       const orderqty = document.createElement('input')
           orderqty.className = 'form-control w-auto ms-2'
           orderqty.id="order"

        const buyBtn = document.createElement('button')
        buyBtn.textContent = "Buy"
        buyBtn.className ="btn btn-info ms-2 me-2"
        
        
        
        const deleteBtn= document.createElement('button')
        deleteBtn.textContent= "Delete"
        deleteBtn.className= 'btn btn-danger'
        
        li.appendChild(orderqty)
        li.appendChild(buyBtn)
        li.appendChild(deleteBtn)
        ul.appendChild(li)
        
        buyBtn.addEventListener('click', ()=>{
            const neworderqty= Number(orderqty.value)
            const currentqty= parseInt(veg.quantity) 

              if (isNaN(neworderqty) || neworderqty <= 0) {
                alert("Please enter a valid quantity!");
                return;
              }


                if (neworderqty > currentqty) {
              alert(`Only ${currentqty} Kg available!`);
               return;
              }

             const updatedqty = currentqty - neworderqty;
  const updatedveg = {
    name: veg.name,
    price: veg.price,
    quantity: updatedqty
  };

  axios
    .put(`${API_URL}/${veg._id}`, updatedveg)
    .then(() => {
      veg.quantity = updatedqty;
      if (updatedqty === 0) {
        // Delete when nothing left
        return axios.delete(`${API_URL}/${veg._id}`);
      }
    })
    .then(() => {
      if (updatedqty === 0) {
        totalveg--;
        document.getElementById('tot').textContent = totalveg;
        li.remove();
      } else {
        li.firstChild.textContent = `${veg.name} Rs:${veg.price} ${updatedqty}Kg`;
      }
    })
    .catch(err => console.log(err));


    
             if (currentqty ===0){
                axios.delete(`${API_URL}/${veg._id}`)
                .then(()=>{
                    totalveg--
                    document.getElementById('total').textContent =totalveg
                    li.remove()
                })
                .catch((err)=>{console.log(err)})
             } 

             if(neworderqty < currentqty){
                 console.log("orderqty",neworderqty);
                  const updatedqty=  veg.quantity-neworderqty
                  const updatedveg = {
                       name:veg.name,
                       price:veg.price,
                       quantity:updatedqty
                  }

                  axios.put(`${API_URL}/${veg._id}`,updatedveg)
                  .then(()=>{
                       veg.quantity = updatedqty
                       if(updatedqty === 0){
                         return axios.delete(`${API_URL}/${veg._id}`)
                       }
                  })
                  .then(()=>{
                        if(updatedqty ===0){
                            totalveg--
                            document.getElementById('tot').textContent = totalveg
                            li.remove()
                        }else{
                            li.firstChild.textContent = `${veg.name} Rs:${veg.price} ${updatedqty}Kg`
                        }
                  })
                  .catch((err)=>{console.log(err)})
             }
        })                   
        
        
           deleteBtn.addEventListener('click', ()=>{
            totalveg--
            document.getElementById('tot').textContent = totalveg    
            li.remove()
            // if(vegetables.quantity ===0){
            //   li.remove()
            //   totalveg--
            //   document.getElementById('tot').textContent= totalveg
              
            // }
              })
 
        
    }