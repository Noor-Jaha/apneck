

const Contact = () => {
 
  const handleFormSubmit = (formData) => {
  //  console.log(formData.entries())
   const formInputData = Object.fromEntries(formData.entries())
   console.log(formInputData)
  }

  return (
    <section className='section-contact'>
      <h2 className='container-title'>Contact Us</h2>
      <div className='contact-wrapper container'>

        <form action={handleFormSubmit}>

          <input
            type="text"
            className='form-control'
            required
            autoComplete='off'
            placeholder='Enter your Name'
            name='UserName' />

          <input
            type="email"
            className='form-control'
            required
            autoComplete='off'
            placeholder='Enter your email'
            name='Email' />

          <textarea
            className='form-control'
            name="message"
            rows='10'
            placeholder='enter your message'
            required
            autoComplete='off'
          ></textarea>

          <button type='submit' value='send'>Send</button>

        </form>
      </div>
    </section>
  )
}

export default Contact