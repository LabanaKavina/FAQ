import {faqData} from './data'
import React from 'react';
import { useState } from 'react';
import FaqList from './components/faqList';
const App = ()=>{
const [faqs, setFaqs]= useState(faqData)


return(<React.Fragment>
  <div className='justify-center align-center p-8 text-white' >
<h1 className='text-white text-center text-xl ' >ESim FAQ</h1> 
  <FaqList faqs={faqs} />
  </div>
</React.Fragment>)
}
export default App;