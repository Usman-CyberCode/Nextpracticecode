// "use client";
// import { useState } from "react";
// import Hero from "@/app/components/Hero";
// import Navbar from "@/app/components/Navbar";
// import Footer from "@/app/components/Footer"

// // export default function Home() {
// //   const [name, setname] = useState("");
// //   const [count, setcount] = useState(0);
// //   const [city, setCity] = useState("");
// //   const [mail, setmail] = useState("");
// //   const [pass, setpass] = useState("");
// //   const [isvisible, setvisible] = useState(false);


// //   function handlesubmit(event: React.FormEvent<HTMLFormElement>) {
// //     event.preventDefault();
// //     if (name === "") {
// //       alert("Please enter your name");
// //       return;
// //     }

// //     if (mail === "") {
// //       alert("Please enter your email");
// //       return;
// //     }
// //     if (city === "") {
// //       alert("Please enter your city");
// //       return;
// //     }
// //     if (pass === "") {
// //       alert("Please enter your pass");
// //       return;
// //     }
// //     if (pass.length < 6) {
// //       alert("Please enter 6 character Password");
// //       return;
// //     }
// //     alert(`Name:${name}\n email:${mail}\n City: ${city}`);
// //   }

// //   return (
// //     <main>
// //       <form onSubmit={handlesubmit}>

// //         <h1>Input Hnadling </h1>
// //         <input type="text" value={name} placeholder="Enter your name" onChange={(event) => setname(event.target.value)} />
// //         <p>Your Name:{name}</p>
// //         <br /><br />
// //         <input type="text" value={city} placeholder="Enter your City" onChange={(event) => setCity(event.target.value)} />
// //         <p>Your City:{city}</p>
// //         <br /><br />
// //         <input type="email" value={mail} placeholder="Enter your mail" onChange={(event) => setmail(event.target.value)} />
// //         <p>Your Mail:{mail}</p><br /><br />
// //         <input type="password" value={pass} placeholder="Enter your Password" onChange={(event) => setpass(event.target.value)} />
// //         <br /><br />

// //         <button type="submit">submit</button>
// //       </form>
// //  <button onClick={()=>setvisible(!isvisible)}>
// //   {isvisible ? "Hide":"Show"}
// //  </button>
// //  {isvisible && <h2>Visible</h2>}



// {/* <h1>MY COUNTER</h1>
//     <h1>{count}</h1>
//     <button onClick={()=>setcount(count+1)}>increase</button><br />
//     <button onClick={()=>setcount(count-1)}>decrease</button><br />
//     <button onClick={()=>setcount(count-count)}>reset</button> */}
        // <Hero
//         title="Muhammad usman tahir"
//         description="whatsupp" />
//         <Footer />
//         <h1>Hello and Wellcome</h1>
//         <p>i am usman tahir</p>*/}
// //     </main>

// //   );
// // }
// import Studentcard from "./components/studentcard";
// export default function Home() {
//   const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js"];
//   const students = [
//     { id: 1, name: "Usman", age: 18 },
//     { id: 2, name: "Ali", age: 19 },
//     { id: 3, name: "Ahmed", age: 20 },
//   ];

//   return (
//     <main>
//       <h1>Stack</h1>
//       <ul>  {skills.map((skill, index) => (<li key={index}><h4>{skill}</h4></li>))}
//       </ul><br /><br />
//       <h1>Student List</h1>
//       {students.map((student) => (<Studentcard
//         key={student.id}
//         name={student.name}
//         age={student.age}
//       />
//         // <div key={student.id}>
//         //   <h2>Name: {student.name}</h2>
//         //   <p>Age: {student.age}</p>
//         // </div>
//       ))}    </main>
//   )
// }
"use client"
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  return (
    <main>
      <h1>Home Page</h1>
      <h3>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio ut assumenda quo. Voluptatibus maiores, eveniet culpa porro similique tempora iste ea, quo, ad nulla nostrum in magni possimus natus nemo!</h3>
      
{/* 
      <nav>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>*/}
      <> 
  {/* <Navbar  logo="Usman Tahir"
        links={["Home", "About", "Services", "Contact","lrts enjoy it"]}
       /> */}

      </>
    </main>
  );
}