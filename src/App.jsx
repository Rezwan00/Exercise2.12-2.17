import { useState, useEffect } from "react"
import personService from './services/person'
import Filter from "./Filter"
import PersonForm from "./PersonForm"
import Persons from "./Persons"
import Notification from "./components/Notifications"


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
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [notificationType, setNotificationType] = useState(null)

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

      personService.getAll().then(initialPersons => {
        setPersons(initialPersons)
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

      const showNotification = (message, type = 'success') => {

        setNotificationMessage(message)
        setNotificationType(type)
  
        setTimeout(() => {
  
          setNotificationMessage(null)
          setNotificationType(null)
  
        }, 5000)
  
  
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


    
      
      personService.create(newPerson).then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        showNotification(`Added ${returnedPerson.name}`, 'success')

      })
        

    }
  
    const handleDelete = (id, name) => {

        const ok = window.confirm(`Delete ${name}?`)
        if (!ok) return

        personService.remove(id).then(() => {
          setPersons(persons.filter(p => p.id !== id))
        })
        .catch(error => {

          showNotification(
            `Information of '${name}' has already been removed from the server`,
      'error'
          )
        })
    }

    const filterPerson = persons.filter((persons)=> persons.name?.toLowerCase().includes(filter.toLowerCase()))



  return(

    <>
    <h2>Phonebook</h2>

      <Filter value={filter} onChange={filterChange} />
 

      <h3> Add a new </h3>

   
    <Notification message={notificationMessage} type={notificationType}/>
    <PersonForm onSubmit={handleSubmit} newName={newName} newNumber={newNumber} handleNnumber={handleNnumber} handleNote={handleNote}/>

    <h2>Numbers</h2>
   

      <Persons filterPerson={filterPerson}  handleDelete={handleDelete}/>
    </>
  )

  }
export default App