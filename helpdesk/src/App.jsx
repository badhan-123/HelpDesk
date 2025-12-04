import Container from "./components/Container"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Toggle_btns from "./components/Toggle_btns"
import IssueManagement from "./components/IssueManagement"
import { Suspense } from "react"
import Loading from "./components/Loading"


const fetchIssues=async()=>{
  const result=await fetch("/data.json");
  return result.json();
}
function App() {
const fetchPromise=fetchIssues();

  return (
    <>
   
  <Navbar></Navbar>
<Suspense fallback={<Loading></Loading>}><IssueManagement fetchPromise={fetchPromise}></IssueManagement>
</Suspense>

  {/* toggle buttons */}


  <Footer></Footer>
    
  
    
    </>
  )
}

export default App
