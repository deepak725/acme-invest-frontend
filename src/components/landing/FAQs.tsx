import { useState } from "react";

const FAQs = () => {
    const FaqList = [
    {
        "Title":"How often are new blog articles published on Acme Invest?",
        "Content":"We publish new blog articles weekly, offering regular insights and analyses on market psychology, investor behaviour, and behavioural finance."
    },
    {
        "Title":"Are the articles in the Educational section suitable for beginners?",
        "Content":"Yes, our Educational articles are accessible to investors of all levels, including beginners. We explain complex concepts in simple terms with practical examples."
    },{
        "Title":"Can I suggest topics for future blog articles or Educational content?",
        "Content":"Absolutely! We value your input and encourage you to share your ideas for future content via our contact form or email."
    },{
        "Title":"Are the strategies and insights provided applicable to all types of investments?",
        "Content":"While the principles of behavioural finance and market psychology apply to various investment types, consider your circumstances and consult a qualified financial advisor before making specific decisions."
    },{
        "Title":"How can I stay informed about new content?",
        "Content":"Subscribe to our newsletter to receive our latest articles in your inbox, and follow us on social media for regular updates and insights."
    }
    ]
    const [activeIndex, setActiveIndex] = useState<number|null>(0);

    const handleClick = (index:number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="container padding-tb">
            {/* <div className="d-flex align-items-center justify-content-center">
                <p className="faq-header">Frequently asked questions</p>
            </div> */}
        <div className="d-flex align-items-center justify-content-center">
            <div className="faq-section accordion" id="accordionExample">
            <h2 className="py-2 text-center h2" style={{"fontWeight":700}}>Frequently Asked Questions</h2>  
                {
                    FaqList.map((res,i)=>{
                        return <div className="accordion-item " style={
                            i!==FaqList.length-1?
                            {"borderTop":"0px","borderRight":"0px","borderLeft":"0px"}:
                            {"border":"none"}
                            
                            } key={i} >
                        <div className="accordion-header" id="headingOne">
                            <div className={`accordion-button ${i===activeIndex ?'' :'collapsed '} ${i===activeIndex? 'fw-bold':''} `} data-bs-toggle="collapse" data-bs-target={"#heading"+i.toString()} onClick={() => handleClick(i)} aria-expanded={false} aria-controls="collapseOne">
                                {res.Title}
                            </div>
                        </div>
                        <div id={"heading"+i.toString()} className={`accordion-collapse collapse ${i === 0?'show':''}`}  aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                <p>{res.Content}</p>
                            </div>
                        </div>
                    </div>
                    })
                }
                
            </div>
        </div>
        </section>
    );
}

export default FAQs;