const PersonForm = ({onSubmit, newName, newNumber, handleNnumber, handleNote}) => {

return (

    <>
     <form onSubmit={onSubmit}>
      <div>
        name: <input value={newName} onChange={handleNote} />
      </div>
      <div>
        Number: <input value={newNumber} onChange={handleNnumber} />
      </div>

      <div>
        <button type="submit">add</button>
      </div>
    </form>
    
    </>
)

}


export default PersonForm