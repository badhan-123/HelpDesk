import React from 'react';

const Toggle_btns = ({toggleStatus,setToggleStatus}) => {
  
  const btns=["All","Pending","Submitted","Reviewed"]
    return (
    <div className="text-right mb-10">
        {btns.map((btn,ind)=>{
return(
<button key={ind}
 onClick={()=>setToggleStatus(btn)} 
className={`toggle-btn  ${toggleStatus==btn && "bg-purple-500! text-white!"} ${ind==0 && "rounded-l-md"} ${ind==btns.length-1 && "rounded-r-md"}`}>
    {btn}</button>

)
    })}

</div>
  );
};

export default Toggle_btns;