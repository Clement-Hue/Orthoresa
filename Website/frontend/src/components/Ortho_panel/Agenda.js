import React from 'react';
import { ReactAgenda ,  guid } from 'react-agenda';
import ReactAgendaCtrl from "./AgendaModal";
import {Modal } from 'react-bootstrap';
import axios from 'axios';
import cookie from 'react-cookies';
import   "../../css/agenda.css";
 
require('moment/locale/fr.js'); // this is important for traduction purpose
 
var colors= {
  'color-1':"rgba(102, 195, 131 , 1)" ,
  "color-2":"rgba(242, 177, 52, 1)" ,
  "color-3":"rgba(235, 85, 59, 1)"
}
 
var now = new Date();
 
var items = [
  {
   _id            :guid(),
    name          : 'Meeting , dev staff!',
    startDateTime : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 0),
    endDateTime   : new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0),
    classes       : 'color-1'
  },
  {
   _id            :guid(),
    name          : 'Working lunch , Holly',
    startDateTime : new Date(now.getFullYear(), now.getMonth(), now.getDate()+1, 11, 0),
    endDateTime   : new Date(now.getFullYear(), now.getMonth(), now.getDate()+1, 13, 0),
    classes       : 'color-2 color-3'
  },
 
];

var firstDayOfWeeek = () => {
  var d = new Date();
  var day = d.getDay(),
      diff = d.getDate() - day + (day == 0 ? -6:1); // adjust when day is sunday
  return new Date(now.getFullYear(),now.getMonth(),diff);
}

 
class Agenda extends React.Component {
  constructor(props){
  super(props);
    this.state = {
      items:items,
      selected:[],
      cellHeight:15,
      showModal:false,
      locale:"fr",
      rowsPerHour:4,
      numberOfDays:7,
      startDate: firstDayOfWeeek(),

    }
    this.handleCellSelection = this.handleCellSelection.bind(this)
    this.handleItemEdit = this.handleItemEdit.bind(this)
    this.handleRangeSelection = this.handleRangeSelection.bind(this)
    this.addNewEvent = this.addNewEvent.bind(this)
  }
  Create_PlageHoraire(param)
  {
    const csrfToken = cookie.load('csrftoken')
    if (csrfToken == undefined)
      return
    const options = {
      url: "/api/panel/Agenda", 
      method: 'POST',
      withCredentials : true,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json;charset=UTF-8',
        'X-CSRFToken': csrfToken
      },
      data: param 
    };
    
    axios(options)
      .then(response => {
        console.log(response)

      }).catch(error => {
        console.log("error",error);
      });
  }


  load_PlageHoraire()
  {
    const options = {
      url: "/api/panel/Agenda", 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    };
    
    axios(options)
      .then(response => {
        let list_items = [] 
        response.data.forEach(element => {
          var date = element.jour.split('-')
          var debut = element.debut.split(':')
          var fin = element.fin.split(':')
          var item = {}
          item['startDateTime'] = new Date(date[0], date[1]-1, date[2],debut[0],debut[1])
          item['endDateTime'] = new Date(date[0], date[1]-1, date[2],fin[0],fin[1])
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

addNewEvent (items,newItem ){

    this.setState({showModal:false ,selected:[] , items:items});
    this._closeModal();
    let data  = {}
    let itemDate = newItem.startDateTime
    data['jour'] = itemDate.getFullYear() + '-' + (itemDate.getMonth() +1)+ '-'+ itemDate.getDate()
    data['debut'] = newItem.startDateTime.getHours() + ':' + newItem.startDateTime.getMinutes()
    data['fin'] = newItem.endDateTime.getHours() + ':' + newItem.endDateTime.getMinutes()
    this.Create_PlageHoraire(data)
  }
 
handleCellSelection(item){
  console.log('handleCellSelection',item)
  if(this.state.selected && this.state.selected[0] === item){
    return this._openModal();
  }
     this.setState({selected:[item] })
}


handleItemEdit(item){
  console.log('handleItemEdit', item)
}

handleRangeSelection(selected){
  this.setState({
    selected:selected ,
    showCtrl:true,
  })
  this._openModal()
}

_closeModal = () => {this.setState({showModal:false })}
_openModal = () => {this.setState({showModal:true})}



componentDidMount()  {
  this.load_PlageHoraire()
  }

componentWillReceiveProps(next ){
  if(next.items){
    this.setState({items:next.items})
  }
}

  render() {
    const csrfToken = cookie.load('csrftoken')
    console.log(this.state.items)
    return (
      <div>
        <ReactAgenda
          minDate={firstDayOfWeeek()}
          maxDate={new Date(now.getFullYear(), now.getMonth()+3)}
          disablePrevButton={false}
          startDate={this.state.startDate}
          startAtTime ={8}
          endAtTime = {20}
          cellHeight={this.state.cellHeight}
          locale={this.state.locale}
          items={this.state.items}
          numberOfDays={this.state.numberOfDays}
          rowsPerHour={this.state.rowsPerHour}
          itemColors={colors}
          autoScale={false}
          fixedHeader={true}
          helper  = {true}
          onItemEdit={this.handleItemEdit.bind(this)}
          onCellSelect={this.handleCellSelection.bind(this)}
          onRangeSelection={this.handleRangeSelection.bind(this)}

          />
            { (csrfToken !== undefined && csrfToken !== null) ?
          <Modal show={this.state.showModal} onHide={this._closeModal}>

              <ReactAgendaCtrl
                items={this.state.items}
                itemColors={colors}
                selectedCells={this.state.selected}
                Addnew={this.addNewEvent}
                edit={this.editEvent}  />

        </Modal> : ""
            }
      </div>
    );
  }
}export default Agenda;