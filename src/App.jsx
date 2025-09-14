import { use, useState } from "react"



export default function App() {
  const [hassan, sethassan] =useState(500);
  const [password ,setpassword] = useState('mynameispassword');
  const [phones,setphones] =useState (
    
  
    [
           {name:'iphone x',price:500,qty:3},
        {name:'iphone 11',price:600,qty:3},
        {name:'iphone 12',price:550,qty:3},
        {name:'iphone 13',price:700,qty:3},  
        {name:'iphone 14',price:700,qty:3},  
        {name:'iphone 15',price:700,qty:3},  
    ]
     
  );
  const addNewphone = () =>{
    let newphoneName = prompt('please enter new phone Name');
    let newphoneprice = +prompt('Enter New phone price');
    let newQty = +prompt ('enter new phone Qty');
    let newobj ={
      name:newphoneName,
      price:newphoneprice,
      qty:newQty,
    };
     let copy = [...phones];
    copy.push(newobj);
    setphones(copy)

  };
  const deletephone =(selectedIndex)=>{
    let newphone = [... phones]
    newphone.splice(selectedIndex,1);
    setphones(newphone)
  }
  const handIeResetphone = ()=>{
    let newphone= [];
    setphones(newphone)
  }
  const phoneUpdate =()=>{
     let newphone = [... phones]
     let Index = +prompt('enter editted nam');
  let newvaleue = prompt('Please Enter New valeue');
  phoneqte[Index] =newvaleue;
  setphones(newphone)
  }

      
  return (
    <div>
      <button onClick={()=>{addNewphone();}}
       className="btn btn-primary">Add New phone</button>
       <button  onClick={()=>{handIeResetphone()}} className="py-2 px-3 bg-red-700  cursor-pointer ml-4">Reset phone</button>
    <table className=" table">
      <thead>
        <tr>
          <th>#</th>
          <th>Item Name</th>
          <th>Item Price</th>
          <th>Item Qty</th>
          <th>Item Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {
         phones.map((el,index)=>{
          return(
             <tr key={index}>
            <td>{index+1}</td>
            <td>{el.name}</td>
            <td>{el.price}</td> 
            <td>{el.qty}</td>

            <td>{el.price *el.qty}</td>
             <td className="flex gap-5">
              <button onClick={()=> {phoneUpdate (index)} } className="  cursor-pointer  btn btn-warning">Update</button>
              <button onClick={()=> {deletephone (index)}} className="btn btn-primary">delete</button>
            </td>
          </tr>
          ); 
         }) 
        }
      </tbody>
    </table>
    </div>
  );
}

      