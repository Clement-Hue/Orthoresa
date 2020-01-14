import React from 'react';
import { ReactAgenda , ReactAgendaCtrl, guid } from 'react-agenda';
import AgendaModal from "./AgendaModal";
import moment from 'moment'
import {Modal,Button,ButtonGroup ,Glyphicon} from 'react-bootstrap';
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
    this.changeView = this.changeView.bind(this)
  }


  load_Absence(id=undefined) {
    var url = "/api/ortho/absence/"
    if (id !== undefined)
      url = url +id + "/"
    axios.get(url)
      .then(response => {
        if (!Array.isArray(response.data))
          response.data = Array(response.data)

        let list_items = this.state.items 
        response.data.forEach(absence => {
          var item = {'startDateTime': moment(absence.debut).toDate() ,
          "endDateTime": moment(absence.fin).toDate(),
          '_id': guid() , 'abs_id': absence.id, "classes": 'color-2'}
          list_items.push(item)
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }


  load_Rendez_vous(id=undefined){
    var url = "/api/ortho/rendez_vous/"
    if (id !== undefined)
      url = url + id +'/'
    axios.get(url)
      .then(response => {
        if (!Array.isArray(response.data))
          response.data = Array(response.data)

        let list_items = this.state.items 
        response.data.forEach(rdv => {
          var item = {"name":  rdv.patient.prenom + ' ' + rdv.patient.no,
          'startDateTime': moment(rdv.debut).toDate() ,
          "endDateTime": moment(rdv.fin).toDate(),
          '_id': guid() , 'rdv_id': rdv.id, "classes": 'color-1'}
          list_items.push(item)
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }


removeEvent(items , item){
  /* supprimer un rdv/abs quand on appuis sur le bouton de suppression*/
    if (!confirm('Etes-vous sûr de vouloir supprimer ?'))
      return
    if ('abs_id'in item)
      axios.delete("/api/ortho/absence/"+ item.abs_id + "/",{data:{'id':item.abs_id}} ).then(response=>{
            this.setState({items:items})
      })
    else if ('rdv_id' in item)
      axios.delete("/api/ortho/rendez_vous/"+ item.rdv_id + "/",{data:{'id':item.rdv_id}}).then(response=>{
          this.setState({items:items})
      })
}

handleItemSize= (items , item) =>{
  /* Change la duration d'un rdv/absence en cas de drag and drop*/
    var data = {}
    data['debut'] = item.startDateTime
    data['fin'] = item.endDateTime
    if ('abs_id'in item){
      axios.put("/api/ortho/absence/"+ item.abs_id + "/",data )
        .then(response => {
          this.setState({items:items})
        }).catch(error => {
          console.log("error",error);
        });
      }
    else if ('rdv_id' in item){
      axios.patch("/api/ortho/rendez_vous/"+ item.rdv_id + "/",data)
        .then(response => {
          this.setState({items:items})
        }).catch(error => {
          console.log("error",error);
        });
      }
    }


setItems = (newItem) => {
  /* Permet de mettre à jour l'agenda lors d'un ajout d'un rdv/abs */
  if ("abs_id" in newItem){
    this.load_Absence(newItem.abs_id)
  }
  else if ('rdv_id' in newItem){
    this.load_Rendez_vous(newItem.rdv_id)
  }
}


handleItemEdit(item){
  console.log('handleItemEdit', item)
}
handleDateRangeChange(startDate){
  /* Permet de passer d'une semaine à l'autre et d'ouvrir le modal sans retour au début*/
  this.setState({startDate:startDate })
}

handleRangeSelection(selected){
  /* Permet d'ouvrir le modal quand on selectionne une zone*/
  this.setState({
    selected:selected 
  })
  this._openModal()
}

handleCellSelection(item){
  /* Permet d'ouvrir le modal en double clic sur une case */
  if(this.state.selected && this.state.selected[0] === item){
    return this._openModal();
  }
     this.setState({selected:[item] })
}
changeView  = (days , event ) =>{
  this.setState({numberOfDays:days})
  }

zoomIn = ()=>{
  var num = this.state.cellHeight + 15
  this.setState({cellHeight:num})
  }
zoomOut = () =>{
  var num = this.state.cellHeight - 15
    this.setState({cellHeight:num})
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
      <div className="content-expanded ">

      <div className="d-flex flex-column">
        <ButtonGroup aria-label size="mg">
          <Button  variant='info' onClick={this.zoomIn}> Zoom +</Button>
          <Button   variant='info' onClick={this.zoomOut}> Zoom -</Button>
          <Button   variant='info' onClick={this._openModal}> Ajouter un événement </Button>
          <Button   variant='info' onClick={this.changeView.bind(null , 7)}> {moment.duration(7, "days").humanize()}  </Button>
          <Button   variant='info' onClick={this.changeView.bind(null , 4)}> {moment.duration(4, "days").humanize()}  </Button>
          <Button   variant='info'onClick={this.changeView.bind(null , 3)}> {moment.duration(3, "days").humanize()}  </Button>
          <Button   variant='info' onClick={this.changeView.bind(null , 1)}> {moment.duration(1, "day").humanize()} </Button>
        </ButtonGroup>
        </div>
        <ReactAgenda
          minDate={moment().startOf('year')}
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
          onItemRemove={this.removeEvent.bind(this)}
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