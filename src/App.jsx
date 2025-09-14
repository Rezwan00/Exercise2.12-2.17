import { useState, useEffect } from "react"
import axios from 'axios'
import Filter from "./Filter"
import PersonForm from "./PersonForm"
import Persons from "./Persons"



const App = ()=> {

  // const [persons, setPersons] = useState([
  //   { name: 'Arto Hellas', number: '040-123456', id: 1 },
  //   { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
  //   { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
  //   { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  // ])

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState("")

    // const hook = () => {

    //     console.log('effect')

    //     axios
    //     .get('http://localhost:3001/persons')
    //     .then(response => {
    //       console.log('promise fulfilled')
    //       setPersons(response.data)
    //     })
    // }

    // useEffect(hook, [])

    useEffect(() => {

      axios
      .get('http://localhost:3001/persons')
      .then(response => {
        console.log('promise fullfilled')
        setPersons(response.data)
      })


    }, [])

    
    const handleNote = (event)=>{

      console.log(event.target.value)
              setNewName(event.target.value)

    }




      const handleNnumber = (event)=> {

            setNewNumber(event.target.value)
           
      }

      const filterChange = (event) => {

        setFilter(event.target.value)
      }



    const handleSubmit = (event) => {

      event.preventDefault();

      const dubplicate = persons.filter(persons => persons.name === newName)
      const dubplicateNum = persons.filter(persons => persons.number === newNumber)

      if(dubplicate.length > 0 || dubplicateNum.length > 0){

        alert(`${newName} is already added to phonebook`)
        return;
      }

      const newPerson = {name: newName, number: newNumber}
      setPersons(persons.concat(newPerson))
      setNewName('');
      setNewNumber('')


    }

    const filterPerson = persons.filter((persons)=> persons.name.toLowerCase().includes(filter.toLowerCase()))


  return(

    <>
    <h2>Phonebook</h2>

      <Filter value={filter} onChange={filterChange} />
 

      <h3> Add a new </h3>

   

    <PersonForm onSubmit={handleSubmit} newName={newName} newNumber={newNumber} handleNnumber={handleNnumber} handleNote={handleNote}/>

    <h2>Numbers</h2>
   

      <Persons filterPerson={filterPerson} />
    </>
  )


}


export default App