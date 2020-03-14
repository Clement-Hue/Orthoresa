(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[15],{

/***/ "./frontend/src/components/Ortho_panel/Liste_patient/ajout_patientModal.js":
/*!*********************************************************************************!*\
  !*** ./frontend/src/components/Ortho_panel/Liste_patient/ajout_patientModal.js ***!
  \*********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @material-ui/core/esm/Button */ "./node_modules/@material-ui/core/esm/Button/index.js");
/* harmony import */ var _material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @material-ui/core/esm/CircularProgress */ "./node_modules/@material-ui/core/esm/CircularProgress/index.js");
/* harmony import */ var _material_ui_core_esm_Fab__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @material-ui/core/esm/Fab */ "./node_modules/@material-ui/core/esm/Fab/index.js");
/* harmony import */ var _material_ui_icons_esm_PersonAdd__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @material-ui/icons/esm/PersonAdd */ "./node_modules/@material-ui/icons/esm/PersonAdd.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _material_ui_core_styles__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @material-ui/core/styles */ "./node_modules/@material-ui/core/esm/styles/index.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Axios */ "./frontend/src/components/Axios.js");





function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var styles = function styles(theme) {
  return {
    iconAdd: {
      backgroundColor: "#77b300",
      "&:hover": {
        backgroundColor: "#99e600"
      }
    },
    valideButton: {
      backgroundColor: "#cc7000",
      borderRadius: 15,
      "&:disabled": {
        backgroundColor: "#FF8C00"
      },
      "&:hover": {
        backgroundColor: "#ffa333"
      }
    }
  };
};

var AjoutPatientModal = /*#__PURE__*/function (_Component) {
  _inherits(AjoutPatientModal, _Component);

  function AjoutPatientModal(props) {
    var _this;

    _classCallCheck(this, AjoutPatientModal);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(AjoutPatientModal).call(this, props));

    _this.handleSubmit = function (e) {
      e.preventDefault();
      var errors = [];
      var errorIndicator = {
        password: false
      };
      ["email", "nom", "prenom"].forEach(function (field) {
        if (_this.state[field] == '') {
          errorIndicator[field] = true;
          if (!errors.includes("Veuillez remplir tous les champs obligatoires")) errors.push("Veuillez remplir tous les champs obligatoires");
        }
      });

      if (errors.length > 0) {
        _this.setState({
          errorIndicator: errorIndicator,
          errors: errors
        });

        return;
      }

      var data = {
        nom: _this.state.nom,
        prenom: _this.state.prenom,
        email: _this.state.email,
        numero_tel: _this.state.numero_tel
      };

      _this.ajout_patient(data);
    };

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.handleOpen = function () {
      _this.setState({
        show: true
      });
    };

    _this.handleClose = function () {
      _this.setState({
        show: false
      });
    };

    _this.state = {
      show: false,
      loading: false,
      errors: [],
      errorIndicator: {
        email: false,
        nom: false,
        prenom: false
      },
      email: '',
      nom: '',
      prenom: '',
      numero_tel: ''
    };
    return _this;
  }
  /**
   * Ajout un patietn dans la Base de donnée avec un mot de passe généré ou émet
   *  un erreur en cas d'adresse mail déjà utilisé
   * @param {*} nom: nom de l'utilisateur
   * @param {*} prenom: prénom de l'utilisateur 
   * @param {*} email: email de l'utilisateur 
   * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif) 
   */


  _createClass(AjoutPatientModal, [{
    key: "ajout_patient",
    value: function ajout_patient(data) {
      var _this2 = this;

      this.setState({
        loading: true
      });
      _Axios__WEBPACK_IMPORTED_MODULE_7__["default"].post("/ortho/patient/create/", data).then(function (response) {
        var new_patient = _objectSpread({}, response.data, {
          details: {
            rdv_duration: "00:30:00"
          }
        });

        _this2.props.ajout_patient(new_patient);

        _this2.handleClose();

        _this2.setState({
          loading: false
        });
      })["catch"](function (error) {
        var errors = [];
        var errorIndicator = {};

        if (error.response.data.email !== undefined) {
          errorIndicator.email = true;
          errors.push("Cette adresse mail existe déjà");
        }

        if (error.response.data.numero_tel !== undefined) {
          errorIndicator.numero_tel = true;
          errors.push("Le numéro de téléphone est incorrect");
        }

        _this2.setState({
          errorIndicator: errorIndicator,
          errors: errors,
          loading: false
        });
      });
    }
    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si tous les champs obligatoires
     * sont remplis et créer les data a envoyé
     */

  }, {
    key: "render",
    value: function render() {
      var errors = this.state.errors;
      var errorIndicator = this.state.errorIndicator;
      var classes = this.props.classes;
      return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_4___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Fab__WEBPACK_IMPORTED_MODULE_2__["default"], {
        variant: "extended",
        className: classes.iconAdd,
        onClick: this.handleOpen,
        "aria-label": "add-patient"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_icons_esm_PersonAdd__WEBPACK_IMPORTED_MODULE_3__["default"], null)), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Modal"], {
        show: this.state.show,
        onHide: this.handleClose
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Modal"].Header, {
        closeButton: true
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Modal"].Title, null, "Ajouter un patient")), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Modal"].Body, null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"], null, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Alert"], {
          variant: "danger",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Group, {
        controlId: "nomID"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Label, null, " Nom"), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Control, {
        className: errorIndicator.nom ? 'is-invalid' : "",
        type: "text",
        name: "nom",
        placeholder: "Entrez votre nom",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Group, {
        controlId: "nomID"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Label, null, " Pr\xE9nom"), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Control, {
        className: errorIndicator.prenom ? 'is-invalid' : "",
        type: "text",
        name: "prenom",
        placeholder: "Entrez votre pr\xE9nom",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Label, null, " Adresse mail"), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Control, {
        className: errorIndicator.email ? 'is-invalid' : "",
        type: "email",
        name: "email",
        placeholder: "Entrez votre adresse mail",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Label, null, " Num\xE9ro de t\xE9l\xE9phone (Optionnel)"), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Form"].Control, {
        className: errorIndicator.numero_tel ? 'is-invalid' : "",
        type: "text",
        name: "numero_tel",
        placeholder: "Entrez votre num\xE9ro de t\xE9l\xE9phone",
        onChange: this.handleInputChange
      })))), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Modal"].Footer, null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Row"], null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", {
        className: "col text-muted"
      }, "Un email sera envoy\xE9 au patient"), this.state.loading ? react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: classes.valideButton,
        variant: "contained",
        disabled: true
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_1__["default"], {
        size: 24
      }), "Ajout en cours...") : react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: classes.valideButton,
        variant: "contained",
        onClick: this.handleSubmit
      }, "Ajouter")))));
    }
  }]);

  return AjoutPatientModal;
}(react__WEBPACK_IMPORTED_MODULE_4__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Object(_material_ui_core_styles__WEBPACK_IMPORTED_MODULE_6__["withStyles"])(styles)(AjoutPatientModal));

/***/ }),

/***/ "./frontend/src/components/Ortho_panel/Liste_patient/listePatientPage.js":
/*!*******************************************************************************!*\
  !*** ./frontend/src/components/Ortho_panel/Liste_patient/listePatientPage.js ***!
  \*******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _material_ui_core_esm_Container__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @material-ui/core/esm/Container */ "./node_modules/@material-ui/core/esm/Container/index.js");
/* harmony import */ var _material_ui_core_esm_Snackbar__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @material-ui/core/esm/Snackbar */ "./node_modules/@material-ui/core/esm/Snackbar/index.js");
/* harmony import */ var _material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @material-ui/core/esm/Button */ "./node_modules/@material-ui/core/esm/Button/index.js");
/* harmony import */ var _material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @material-ui/core/esm/CircularProgress */ "./node_modules/@material-ui/core/esm/CircularProgress/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _material_ui_lab_Alert__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @material-ui/lab/Alert */ "./node_modules/@material-ui/lab/esm/Alert/index.js");
/* harmony import */ var _material_ui_core_styles__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @material-ui/core/styles */ "./node_modules/@material-ui/core/esm/styles/index.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Axios */ "./frontend/src/components/Axios.js");
/* harmony import */ var react_select__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! react-select */ "./node_modules/react-select/dist/react-select.browser.esm.js");
/* harmony import */ var _ajout_patientModal__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./ajout_patientModal */ "./frontend/src/components/Ortho_panel/Liste_patient/ajout_patientModal.js");
/* harmony import */ var _store_actions_alerte__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../store/actions/alerte */ "./frontend/src/components/store/actions/alerte.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");





function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }











var styles = function styles(theme) {
  return {
    activeButton: {
      color: "#006600"
    }
  };
};

var listePatientPage = /*#__PURE__*/function (_Component) {
  _inherits(listePatientPage, _Component);

  function listePatientPage() {
    var _this;

    _classCallCheck(this, listePatientPage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(listePatientPage).call(this));

    _this.supprime_patient = function (patient_id, refused) {
      if (!confirm("\xCAtes-vous s\xFBr de vouloir ".concat(refused ? "refusé" : "supprimer", " ce patient ?"))) return;
      _Axios__WEBPACK_IMPORTED_MODULE_8__["default"]["delete"]("/ortho/patient/".concat(patient_id, "/supprime/")).then(function (response) {
        // Suppression du patient de la liste des patient
        var index = _this.state.liste_patient.findIndex(function (patient) {
          return patient.id == patient_id;
        });

        var liste_patient = _toConsumableArray(_this.state.liste_patient);

        liste_patient.splice(index, 1);

        _this.setState({
          liste_patient: liste_patient
        });

        if (refused === true) {
          // Met à jour l'indicateur dans le menu
          _this.props.nonActive_patient_diminish();
        }
      })["catch"](function (error) {
        alert("Une erreur s'est produite");
        console.log(error.response);
      });
    };

    _this.change_rdv_duration = function (patient_id, selectRdvDuration) {
      _Axios__WEBPACK_IMPORTED_MODULE_8__["default"].put("/ortho/patient/".concat(patient_id, "/update/"), {
        rdv_duration: selectRdvDuration.value
      }).then(function (response) {
        _this.setState({
          successChange: true
        });
      })["catch"](function (error) {
        console.log(error.response);
      });
    };

    _this.ajout_patient = function (new_patient) {
      _this.setState({
        liste_patient: [].concat(_toConsumableArray(_this.state.liste_patient), [new_patient])
      });
    };

    _this.listPatient_nonActive = function () {
      var _this$state = _this.state,
          liste_patient = _this$state.liste_patient,
          successChange = _this$state.successChange;
      var classes = _this.props.classes;
      return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Table"], {
        responsive: true,
        striped: true,
        bordered: true,
        hover: true,
        size: "sm"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("thead", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("th", {
        colSpan: "3"
      }, " Liste des patients non activ\xE9"))), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tbody", null, liste_patient.map(function (patient) {
        if (!patient.is_active) return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tr", {
          key: patient.id
        }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", {
          style: {
            width: "75%"
          }
        }, patient.nom, " ", patient.prenom), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", {
          style: {
            textAlign: "center"
          }
        }, _this.state.activatedPatient_id == patient.id && _this.state.loading ? react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_3__["default"], {
          size: 20
        }) : react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_2__["default"], {
          className: classes.activeButton,
          onClick: _this.activate_patient.bind(_assertThisInitialized(_this), patient.id)
        }, "Valider")), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_2__["default"], {
          color: "secondary",
          onClick: _this.supprime_patient.bind(_assertThisInitialized(_this), patient.id, true)
        }, "Refuser")));
      })));
    };

    _this.listPatient_Active = function () {
      var liste_patient = _this.state.liste_patient;
      var options = [{
        label: "15 min",
        value: "00:15:00"
      }, {
        label: "30 min",
        value: "00:30:00"
      }, {
        label: "45 min",
        value: "00:45:00"
      }, {
        label: "60 min",
        value: "01:00:00"
      }, {
        label: "90 min",
        value: "01:30:00"
      }, {
        label: "120 min",
        value: "02:00:00"
      }];
      return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_5__["Table"], {
        responsive: true,
        striped: true,
        bordered: true,
        hover: true,
        size: "sm"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("thead", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("th", null, " Liste des patients "), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("th", null, "Dur\xE9e rendez-vous"))), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tbody", null, liste_patient.map(function (patient) {
        if (patient.is_active) return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("tr", {
          key: patient.id
        }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", null, patient.nom, " ", patient.prenom), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react_select__WEBPACK_IMPORTED_MODULE_9__["default"], {
          onChange: _this.change_rdv_duration.bind(_assertThisInitialized(_this), patient.id),
          options: options,
          defaultValue: options.find(function (option) {
            return option.value == patient.details.rdv_duration;
          }),
          menuPortalTarget: document.body
        })), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_2__["default"], {
          color: "secondary",
          onClick: _this.supprime_patient.bind(_assertThisInitialized(_this), patient.id, false),
          variant: "contained"
        }, "Supprimer")));
      })));
    };

    _this.handleCloseAlert = function (event, reason) {
      if (reason === "clickaway") return;

      _this.setState({
        successChange: false
      });
    };

    _this.state = {
      liste_patient: [],
      activatedPatient_id: -1,
      loading: false,
      successChange: false
    };
    return _this;
  }
  /**
   * Liste de tous les patient (actif ou non) que possède l'orthophoniste
   */


  _createClass(listePatientPage, [{
    key: "load_patient",
    value: function load_patient() {
      var _this2 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_8__["default"].get("/ortho/patient/").then(function (response) {
        _this2.setState({
          liste_patient: response.data
        });
      });
    }
    /**
     * Active le patient lorsqu'on a cliqué sur le bouton activé et met à jour la liste des
     * patient affiché, émet l'action nonActive_patient_diminish pour mettre à jour l'icone "Nouveau" 
     * à côté de l'onglet "liste des patients"
     * @param {int} patient_id: id du patient à activer
     */

  }, {
    key: "activate_patient",
    value: function activate_patient(patient_id) {
      var _this3 = this;

      this.setState({
        activatedPatient_id: patient_id,
        loading: true
      });
      _Axios__WEBPACK_IMPORTED_MODULE_8__["default"].put("/ortho/patient/".concat(patient_id, "/activation/")).then(function (response) {
        var index = _this3.state.liste_patient.findIndex(function (patient) {
          return patient.id == patient_id;
        });

        var liste_patient = _toConsumableArray(_this3.state.liste_patient);

        liste_patient[index].is_active = true;

        _this3.setState({
          liste_patient: liste_patient
        }); // Met à jour l'indicateur dans le menu


        _this3.props.nonActive_patient_diminish();
      })["catch"](function (error) {
        _this3.setState({
          loading: false
        });

        alert("Une erreur s'est produite");
        console.log(error);
      });
    }
    /**
     * Supprime un patient lorsqu'on a cliqué sur supprimé, et met à jour la liste des patient
     * affiché.
     * Demande à l'orthophoniste confirmation avant suppresion
     * @param {int} patient_id: id du patient à supprimé
     * @param {bool} refused: permet de savoir si le patient a été supprimé ou refusé
     */

  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.load_patient();
    }
  }, {
    key: "render",
    value: function render() {
      var successChange = this.state.successChange;
      return react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_4___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Container__WEBPACK_IMPORTED_MODULE_0__["default"], {
        maxWidth: "sm"
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_core_esm_Snackbar__WEBPACK_IMPORTED_MODULE_1__["default"], {
        anchorOrigin: {
          vertical: "top",
          horizontal: "center"
        },
        open: successChange,
        autoHideDuration: 1500,
        onClose: this.handleCloseAlert
      }, react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_material_ui_lab_Alert__WEBPACK_IMPORTED_MODULE_6__["default"], {
        onClose: this.handleCloseAlert,
        variant: "filled",
        severity: "success"
      }, "Modification effectu\xE9e !")), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_ajout_patientModal__WEBPACK_IMPORTED_MODULE_10__["default"], {
        ajout_patient: this.ajout_patient
      }), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(this.listPatient_nonActive, null), react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(this.listPatient_Active, null)));
    }
  }]);

  return listePatientPage;
}(react__WEBPACK_IMPORTED_MODULE_4__["Component"]);

var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    nonActive_patient_diminish: function nonActive_patient_diminish() {
      return dispatch(_store_actions_alerte__WEBPACK_IMPORTED_MODULE_11__["nonActive_patient_diminish"]());
    }
  };
};

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_12__["connect"])(null, mapDispatchToProps)(Object(_material_ui_core_styles__WEBPACK_IMPORTED_MODULE_7__["withStyles"])(styles)(listePatientPage)));

/***/ })

}]);
//# sourceMappingURL=15.c6955a59.chunk.js.map