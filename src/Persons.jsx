const Persons = ( {filterPerson})=> {

return(



    <>
    
    
    <ul>
        {filterPerson.map((person) => (
          <li key={person.id}>
            {person.name} {person.number}
          </li>
        ))}
      </ul>
    
    
    
    </>
)

}


export default Persons