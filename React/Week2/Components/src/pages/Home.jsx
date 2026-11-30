import React from 'react'

export const Home = () => {
  const studentName = "Lakshmanan G";
  const marks = 85;
  const productName = "Wireless Mouse";
  const price = 899;
  const quantity = 2;

  return (
    <div className='tasks-container'>
        <section className='task-card'>
            <span className='task-badge'>Task1 (static)</span>
            <h1 className='portal-title'>Student Portal</h1>
            <span className='portal-desc'>Welcome to React Class</span>
        </section>

        <section className='task-card'>
            <span className='task-badge'>Task2 (static card)</span>
            <div className='course-card'>
                <h3 className='course-title'>React Basics</h3>
                <p className='course-info'>Duration: 4 Weeks</p> 
                <p className='course-info'>Mode: Offline</p>   
            </div>
        </section>

        <section className='task-card'>
            <span className='task-badge'>Task3 (primitive string)</span>
            <p>Student Name: <span className='value-highlight'>{studentName}</span></p>
        </section>  

        <section className='task-card'>
            <span className='task-badge'>Task4 (primitive number)</span>
            <p>Marks: <span className='value-highlight'>{marks}</span></p>
        </section>  

        <section className='task-card'>
            <span className='task-badge'>Task5 (primitive variables)</span>
            <div className="product-details">
                <p>Product: <span>{productName}</span></p>
                <p>Price: <span>{`₹${price}`}</span></p>
                <p>Quantity: <span>{quantity}</span></p>
            </div>
        </section> 
    </div>
  )
}
