import React from 'react';
import { ReactAgenda , ReactAgendaCtrl, guid } from 'react-agenda';
import AgendaAddModal from "./AddModal/Agenda_AddModal";
import InfoRdvModal from './EditModal/InfoRdvModal';
import ModifyAbs_Modal from "./EditModal/ModifyAbs_Modal";
import moment from 'moment'
import {Modal,Button,ButtonGroup ,Glyphicon} from 'react-bootstrap';
import axios from 'axios';
import cookie from 'react-cookies';
import   "../../../css/agenda.css";
 
require('moment/locale/fr.js'); // this is important for traduction purpose
 
 
var now = new Date();
 
 
class Agenda extends React.Component {
  constructor(props){
  super(props);
    this.state = {
      items:[],
      selected:[],
      cellHeight:15,
      show_AddModal:false,
      show_RdvEditModal: false,
      show_AbsEditModal: false,
      locale:"fr",
      rowsPerHour:4,
      numberOfDays:7,
      rdv_id:0,
      abs_id:0,
      startDate: moment().startOf('week'),

    }
    this.handleCellSelection = this.handleCellSelection.bind(this)
    this.handleItemEdit = this.handleItemEdit.bind(this)
    this.handleRangeSelection = this.handleRangeSelection.bind(this)
    this.changeView = this.changeView.bind(this)
  }

  /**
   * Permet de charger toutes les absences ou une absence spécifique si une id
   * est passé en paramètre
   * @param  {} id=undefined: id de l'absence à get dans la Base de donnée
   */
  load_Absence(id=undefined) {
    var url = "/api/ortho/absence/";
    if (id !== undefined)
      url = url +id + "/";
    axios.get(url)
      .then(response => {
        if (!Array.isArray(response.data))
          response.data = Array(response.data);

        var index = 0;
        let list_items = this.state.items;
        response.data.forEach(absence => {
          var item = {'startDateTime': moment(absence.debut).toDate() ,
          "endDateTime": moment(absence.fin).toDate(),
          '_id': guid() , 'abs_id': absence.id, "classes": 'color-2'}

          // Vérifie si l'item n'est pas déjà dans la liste (en cas de mise à jour)
          if ((index = list_items.findIndex(x => x.abs_id == item.abs_id) ) != -1 )
            list_items[index] = item;
          else
            list_items.push(item);
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }


  /**
   * Permet de charger tous les rendez-vous ou un rendez-vous spécifique si une id
   * est passé en paramètre
   * @param  {} id=undefined: id du rendez-vous à get dans la Base de donnée
   */
  load_Rendez_vous(id=undefined){
    var url = "/api/ortho/rendez_vous/";
    if (id !== undefined)
      url = url + id +'/';
    axios.get(url)
      .then(response => {
        if (!Array.isArray(response.data))
          response.data = Array(response.data);

        var index = 0;
        let list_items = this.state.items ;
        response.data.forEach(rdv => {
          var item = {"name":  `${rdv.patient.prenom} ${rdv.patient.nom}`,
          'startDateTime': moment(rdv.debut).toDate() ,
          "endDateTime": moment(rdv.fin).toDate(),
          '_id': guid() , 'rdv_id': rdv.id, "classes": 'color-4'};
          if (!rdv.confirme)
            item.classes = 'color-1';

          // Vérifie si l'item n'est pas déjà dans la liste (en cas de mise à jour)
          if ((index = list_items.findIndex(x => x.rdv_id == item.rdv_id) )!= -1 )
            list_items[index] = item;
          else
            list_items.push(item);
        });
        this.setState({
          items : list_items,
        })
      }).catch(error => {
        console.log("error",error);
      });
  }

/**
 * Supprime l'événemnt lorsque l'utilisateur clique sur le bouton de suppresoin.
 * Affiche une fenêtre de confirmation avant suppression
 * @param  {} items: liste de tous les événement charger sur la page de l'agenda
 * @param  {} item: item à supprimer
 */
removeEvent(items , item){
  /* supprimer un rdv/abs quand on appuis sur le bouton de suppression*/
    if ('abs_id'in item){
      if (!confirm("Etes-vous sûr de vouloir supprimer cette absence ?"))
        return
      axios.delete(`/api/ortho/absence/${item.abs_id}/`,{data:{'id':item.abs_id}} ).then(response=>{
            this.setState({items:items})
      })
    }
    else if ('rdv_id' in item){
      if (!confirm(`Etes-vous sûr de vouloir supprimer le rendez-vous avec ${item.name}?`))
        return
      axios.delete(`/api/ortho/rendez_vous/${item.rdv_id}/`,{data:{'id':item.rdv_id}}).then(response=>{
          this.setState({items:items})
      })
    }
}

/**
 * Met à jour la fin d'une abs/rdv en cas de drag and drop.
 * Bug: en cas d'erreur renvoyé par la Base de donnée, l'affichage se met à jour malgré tout.
 * @param  {} items: liste de tous les événements chargés sur la page de l'agenda
 * @param  {} item: événement à mettre à jour
 */
handleItemSize= (items , item) =>{
    var data = {debut: item.startDateTime, fin: item.endDateTime}
    if ('abs_id'in item){
      axios.patch(`/api/ortho/absence/${item.abs_id}/`,data)
        .then(response => {
          this.load_Absence(item.abs_id)
        }).catch(error => {
          console.log("error",error);
        });
      }
    else if ('rdv_id' in item){
      axios.patch(`/api/ortho/rendez_vous/${item.rdv_id}/`,data)
        .then(response => {
          this.load_Rendez_vous(item.rdv_id)
        }).catch(error => {
          console.log("error",error);
        });
      }
    }

/**
 * Permet de mettre à jour l'agenda lors d'un ajout ou modification d'une abs/rdv
 * @param  {} newItem: nouvelle item ou item modifié
 */
setItems = (newItem) => {
  if ("abs_id" in newItem){
    this.load_Absence(newItem.abs_id)
  }
  else if ('rdv_id' in newItem){
    this.load_Rendez_vous(newItem.rdv_id)
  }
}

/**
 * Permet d'ouvrir les modals d'edition : absence ou rendez-vous 
 * @param  {} item: événemnet à éditer (quand l'utilistaeur clique sur le bouton d'edition)
 */
handleItemEdit(item){
  if ('rdv_id' in item){
    this.setState({
      rdv_id:item.rdv_id
    })
    this._open_RdvEditModal()
  }
  else if ('abs_id' in item){
    this.setState({
      abs_id:item.abs_id
    })
    this._open_AbsEditModal()
  }
}
/**
 * Permet de passer d'une semaine à l'autre et d'ouvrir les modals sans revenir à la 1er semaine
 * @param  {} startDate: date de début
 */
handleDateRangeChange(startDate){
  this.setState({startDate:startDate })
}
/**
 * Permet d'ouvrir le modal d'ajout (abs/rdv) quand on selectionne une zone 
 * @param  {} selected: zone selectionné
 */
handleRangeSelection(selected){
  this.setState({
    selected:selected 
  })
  this._openAddModal()
}

/**
 * Permet d'ouvir le modal d'ajout (abs/rdv) en double clic sur une case
 * @param  {} item: item selectionné
 */
handleCellSelection(item){
  if(this.state.selected && this.state.selected[0] === item)
    return this._openAddModal();

  this.setState({selected:[item] })
}

/**
 * Change le nombre de jour à afficher dans l'agenda
 * @param  {} days: nombre de jour à afficher
 * @param  {} event
 */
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

/* Control l'affichage du modal d'ajout */
_closeAddModal = () => {this.setState({show_AddModal:false })}
_openAddModal = () => {this.setState({show_AddModal:true})}

/* Control l'affichage du modal d'edition d'un rdv */
_close_RdvEditdModal = () => {this.setState({show_RdvEditModal:false })}
_open_RdvEditModal = () => {this.setState({show_RdvEditModal:true})}

/* Control l'affichage du modal d'edition d'une absence */
_close_AbsEditdModal = () => {this.setState({show_AbsEditModal:false })}
_open_AbsEditModal = () => {this.setState({show_AbsEditModal:true})}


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
          <Button   variant='info' onClick={this._openAddModal}> Ajouter un événement </Button>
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

          <Modal show={this.state.show_AddModal} onHide={this._closeAddModal}>

              <AgendaAddModal
                setItems={this.setItems}
                selectedCells={this.state.selected}
                closeModal={this._closeAddModal}
                cellHeight = {this.state.cellHeight}
                />

          </Modal>
          
          <Modal show={this.state.show_RdvEditModal} onHide={this._close_RdvEditdModal}>

              <InfoRdvModal
                setItems={this.setItems}
                closeModal={this._close_RdvEditdModal}
                rdv_id = {this.state.rdv_id}
                />

          </Modal>

          <Modal show={this.state.show_AbsEditModal} onHide={this._close_AbsEditdModal}>

              <ModifyAbs_Modal
                setItems={this.setItems}
                closeModal={this._close_AbsEditdModal}
                abs_id = {this.state.abs_id}
                />

          </Modal>
          
          </div>
    );
  }
}export default Agenda;