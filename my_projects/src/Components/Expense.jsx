import { useState,useEffect } from 'react';
import './Expense.css';


function ExpenseForm(){

  const [inputValue,setInputValue] = useState('');
  const [inputAmounts,setInputAmounts]=useState('');
  const [items,setItems]=useState(()=>{
    const savedItems=localStorage.getItem('expenseItems');
    return savedItems ? JSON.parse(savedItems) : [];
  });
  
  useEffect(()=>{
     localStorage.setItem('expenseItems',JSON.stringify(items));
  },[items]);

    const handleInputValue=(e)=>{
       setInputValue(e.target.value)
    }
    const handleAmountValue=(e)=>{
      setInputAmounts(e.target.value);
    }
    const changeBtn=()=>{
      if(inputValue.trim()!='' && inputAmounts.trim()!=''){

        const newItem={
          name: inputValue,
          price: Number(inputAmounts),
        }

        setItems([...items,newItem]);
        
        setInputValue('');
        setInputAmounts('');
      }
      
    }
    const total=items.reduce((total,item)=>(total+item.price),0)

  return (
    
    <div className="header">
     <h1>Expense Tracker</h1>
     <input type="text" value={inputValue} onChange={handleInputValue} placeholder='Expense Title' className='tex' />&nbsp; &nbsp;
     <input type="text" value={inputAmounts} onChange={handleAmountValue} placeholder=' ₹ Amount' className='tex' />&nbsp; &nbsp;
    <button className='btn' onClick={changeBtn}>ADD EXPENSE</button>
    <br /> <br />
    <div className='drop'>
      <select className='down'>
        <option value="">options</option>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
     </select>
     <span className='balance'>BALANCE : <span>₹</span></span>
    </div>
    <br/> <br />
     <div className='ei'>
       <span className='total'>Expense : <span>₹ {total}</span></span>
       <span className='income'>INCOME : <span>₹</span>  </span>
     </div>
    
    <div className='pi'>
       <span className='it'>Items</span>
       <span className='price'>Prices</span>
     </div>

     <ul>
      {items.map((item,index)=>(
       <li key={index} className='list'>
         <span className='item'>{item.name}</span>
         <span className='amount'> ₹{item.price}</span>
       </li>
      ))}
      
         
       
     </ul>
     
    </div>
     
    
  )
}

export default ExpenseForm;
