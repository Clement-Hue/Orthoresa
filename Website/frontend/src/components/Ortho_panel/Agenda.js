import React from 'react';
import { ReactAgenda , ReactAgendaCtrl, guid } from 'react-agenda';
import AgendaModal from "./AgendaModal";
import moment from 'moment'
import {Modal } from 'react-bootstrap';
import axios from 'axios';
import cookie from 'react-cookies';
import   "../../css/agenda.css";
 
require('moment/locale/fr.js'); // this is important for traduction purpose
 
 
var now = new Date();
 
 
class Agenda extends React.Component {
  constructor(props){
  super(props);
    this.state = {
      items:[],
      selected:[],
      cellHeight:15,
      showModal:false,
      locale:"fr",
      rowsPerHour:4,
      numberOfDays:7,
      startDate: moment().startOf('week'),

    }
    this.handleCellSelection = this.handleCellSelection.bind(this)
    this.handleItemEdit = this.handleItemEdit.bind(this)
    this.handleRangeSelection = this.handleRangeSelection.bind(this)
  }


  load_Absence()
  {
    const options = {
      url: "/api/ortho/absence/", 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    };
    
    axios(options)
      .then(response => {
        let list_items = this.state.items 
        response.data.forEach(absence => {
          var item = {}
          item['startDateTime'] = moment(absence.debut).toDate()
          item['endDateTime'] =  moment(absence.fin).toDate()
          item['_id'] = guid()
          item['classes'] = 'color-2'
          list_items.push(item)
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }


  load_Rendez_vous()
  {
    const options = {
      url: "/api/ortho/rendez_vous/", 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    };
    
    axios(options)
      .then(response => {
        let list_items = this.state.items 
        console.log(response.data)
        response.data.forEach(rdv => {
          var item = {}
          item['name'] = rdv.patient.prenom + ' ' + rdv.patient.nom
          item['startDateTime'] = moment(rdv.jour +' ' + rdv.debut).toDate()
          item['endDateTime'] =  moment(rdv.jour + ' ' + rdv.fin).toDate()
          item['_id'] = guid()
          item['classes'] = 'color-1'
          list_items.push(item)
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }


handleCellSelection(item){
  if(this.state.selected && this.state.selected[0] === item){
    return this._openModal();
  }
     this.setState({selected:[item] })
}

setItems = (newItem) => {
  let list_items = this.state.items
  list_items.push(newItem)
  this.setState({
    items: list_items
  })
}


handleItemEdit(item){
  console.log('handleItemEdit', item)
}
handleDateRangeChange(startDate){
  this.setState({startDate:startDate })
}

handleRangeSelection(selected){
  this.setState({
    selected:selected 
  })
  this._openModal()
}

_closeModal = () => {this.setState({showModal:false })}
_openModal = () => {this.setState({showModal:true})}



componentDidMount()  {
  this.load_Absence()
  this.load_Rendez_vous()
  }


  render() {
    const csrfToken = cookie.load('csrftoken')
    console.log(this.state.items)
    return (
      <div>
        <ReactAgenda
          minDate={moment().startOf('week')}
          maxDate={new Date(now.getFullYear(), now.getMonth()+3)}
          disablePrevButton={false}
          startDate={this.state.startDate}
          startAtTime ={9}
          endAtTime = {19}
          cellHeight={this.state.cellHeight}
          locale={this.state.locale}
          items={this.state.items}
          numberOfDays={this.state.numberOfDays}
          rowsPerHour={this.state.rowsPerHour}
          autoScale={false}
          fixedHeader={true}
          helper  = {true}
          onItemEdit={this.handleItemEdit.bind(this)}
          onCellSelect={this.handleCellSelection.bind(this)}
          onRangeSelection={this.handleRangeSelection.bind(this)}
          onDateRangeChange={this.handleDateRangeChange.bind(this)} />
          />

            { (csrfToken !== undefined && csrfToken !== null) ?
          <Modal show={this.state.showModal} onHide={this._closeModal}>

              <AgendaModal
                setItems={this.setItems}
                selectedCells={this.state.selected}
                edit={this.editEvent}
                closeModal={this._closeModal}
                cellHeight = {this.state.cellHeight}  />


        </Modal> : ""
            }
      </div>
    );
  }
}export default Agenda;