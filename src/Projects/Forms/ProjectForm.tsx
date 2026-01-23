


function ProjectForm () {
  return (
    <>
     <section className="">
        <div className="flex flex-col items-center">
          <form action="">
            <div className="flex flex-col shadow-md my-4 p-15 w-2xl outline-1 outline-white">
              <div>
                <h1 className="font-bold text-2xl ">Nuevo proyecto</h1>
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="" className="text-2xl mb-2">Título:</label>
                <input type="text" className="bg-white rounded-md pl-3 py-3 mb-2 outline-1 outline-indigo-800 text-2xl text-black"/>
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="" className="text-2xl mb-2">Descripción:</label>
                <textarea className="bg-white rounded-md pl-3 py-3 mb-2 outline-1 outline-indigo-800 text-2xl text-black"></textarea>
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="" className="text-2xl mb-2">Fecha de creación:</label>
                <input type="date" name="" id="" className="bg-white rounded-md pl-3 py-3 mb-2 outline-1 outline-indigo-800 text-2xl text-black"/>
              </div>
              <div className="flex flex-col justify-between">
                <label htmlFor="" className="text-2xl mb-2">Fecha de modificación:</label>
                <input type="date" name="" id="" className="bg-white rounded-md pl-3 py-3 mb-2 outline-1 outline-indigo-800 text-2xl text-black"/>
              </div>
                <label htmlFor="" className="text-2xl mb-2">Palabras clave:</label>
                <textarea className="bg-white rounded-md pl-3 py-3 mb-2 outline-1 outline-indigo-800 text-2xl text-black"></textarea>
              <div>
                <button className="w-full mt-5 py-5 outline-1 outline-white hover:cursor-pointer">CREAR</button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default ProjectForm