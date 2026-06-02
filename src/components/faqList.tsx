import React, { useState } from "react";
import { MdArrowForwardIos } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";


const FaqList =(Faqs :{ faqs: { faqid: string; faqtitle: string; faqcontent: string; }[] })=>{
    const[content,setContent]=useState("")
    const[id,setId] = useState("")
    const[dialog,setDialog]=useState(false)
    const onSelectFaq = (content:string,id:string)=>{
        setContent(content)
        setId(id)
    }
    const selectDialog =()=>{
        setDialog((dialog)=> !dialog)
    }
    return(
        <React.Fragment>
            {Faqs.faqs.map((faq)=>{
                return(
                    <div key={faq.faqid} className=" flex flex-wrap justify-between gap-4 border border-solid p-3 m-1 hover:bg-white hover:text-black" onClick={selectDialog} >
                        <div className="flex justify-between gap-10">
                         <span>
                            {faq.faqtitle}
                            </span>
                            {dialog && faq.faqid === id ? < MdKeyboardArrowDown fontSize={40} onClick={()=>onSelectFaq(faq.faqcontent,faq.faqid)} />: <MdArrowForwardIos fontSize={20} onClick={()=>onSelectFaq(faq.faqcontent,faq.faqid)} />}
                        </div>
                       {dialog && faq.faqid === id && content && <>
                       <div className="flex" >
                        {content}
                       </div>
                       </>}
                    </div>
                )
            })}
        </React.Fragment>
    )
};
export default FaqList