import React from 'react'
import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'
import MapSection from './MapSection'
import ContactHeader from './ContactHeader'

const ContactUs = () => {
  return (
      <div>  
          <ContactHeader/>
          <ContactForm />
          <ContactInfo />
          <MapSection/>
    </div>
  )
}

export default ContactUs
