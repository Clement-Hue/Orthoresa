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
    axios.get("/api/ortho/absence/")
      .then(response => {
        let list_items = this.state.items 
        response.data.forEach(absence => {
          var item = {}
          item['startDateTime'] = moment(absence.debut).toDate()
          item['endDateTime'] =  moment(absence.fin).toDate()
          item['_id'] = guid()
          item["abs_id"] = absence.id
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
    axios.get("/api/ortho/rendez_vous/")
      .then(response => {
        let list_items = this.state.items 
        response.data.forEach(rdv => {
          var item = {}
          item['name'] = rdv.patient.prenom + ' ' + rdv.patient.nom
          item['startDateTime'] = moment(rdv.debut).toDate()
          item['endDateTime'] =  moment(rdv.fin).toDate()
          item['_id'] = guid()
          item['rdv_id'] = rdv.id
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
  change_AbsenceDuration(param,id,items){
    const options = {
      url: "/api/ortho/absence/"+ id + "/", 
      method: 'PUT',
      withCredentials : true,
      data: param 
    };
    
    axios(options)
      .then(response => {
        console.log(response.data)
        this.setState({items:items})

      }).catch(error => {
        console.log("error",error);
      });
  }
  change_RdvDuration(param,id,items){
    const options = {
      url: "/api/ortho/rendez_vous/"+ id + "/", 
      method: 'PATCH',
      withCredentials : true,
      data: param 
    };
    
    axios(options)
      .then(response => {
        console.log(response.data)
        this.setState({items:items})

      }).catch(error => {
        console.log("error",error);
      });
  }


handleItemSize= (items , item) =>{
    var data = {}
    data['debut'] = item.startDateTime
    data['fin'] = item.endDateTime
    if ('abs_id'in item){
      this.change_AbsenceDuration(data,item.abs_id,items)
      }
    else if ('rdv_id' in item){
      this.change_RdvDuration(data,item.rdv_id,items)
      }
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
          onChangeDuration={this.handleItemSize.bind(this)}
          onRangeSelection={this.handleRangeSelection.bind(this)}
          onDateRangeChange={this.handleDateRangeChange.bind(this)} />
          />

          <Modal show={this.state.showModal} onHide={this._closeModal}>

              <AgendaModal
                setItems={this.setItems}
                selectedCells={this.state.selected}
                edit={this.editEvent}
                closeModal={this._closeModal}
                cellHeight = {this.state.cellHeight}  />

          </Modal>
      </div>
    );
  }
}export default Agenda;