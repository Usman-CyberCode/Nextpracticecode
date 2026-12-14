// export default function StudentsLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <section>
//       <h1>Students Dashboard</h1>

//       <nav>
//         <p>Students Section</p>
//       </nav>

//       {children}
//     </section>
//   );
// }
export default function Studentslayout({children,}:{children:React.ReactNode}){
    return(
        <section>
             <h1>Students Dashboard</h1>

       <nav>
         <p>Students Section</p>
       </nav>

       {children}
        </section>
    );
}