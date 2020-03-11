(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[11],{

/***/ "./frontend/src/components/Ortho_panel/Parametre/parametre.js":
/*!********************************************************************!*\
  !*** ./frontend/src/components/Ortho_panel/Parametre/parametre.js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _material_ui_core_esm_Container__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @material-ui/core/esm/Container */ "./node_modules/@material-ui/core/esm/Container/index.js");
/* harmony import */ var _material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @material-ui/core/esm/Button */ "./node_modules/@material-ui/core/esm/Button/index.js");
/* harmony import */ var _material_ui_core_esm_TableContainer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @material-ui/core/esm/TableContainer */ "./node_modules/@material-ui/core/esm/TableContainer/index.js");
/* harmony import */ var _material_ui_core_esm_Table__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @material-ui/core/esm/Table */ "./node_modules/@material-ui/core/esm/Table/index.js");
/* harmony import */ var _material_ui_core_esm_TableBody__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @material-ui/core/esm/TableBody */ "./node_modules/@material-ui/core/esm/TableBody/index.js");
/* harmony import */ var _material_ui_core_esm_TextField__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @material-ui/core/esm/TextField */ "./node_modules/@material-ui/core/esm/TextField/index.js");
/* harmony import */ var _material_ui_core_esm_Switch__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @material-ui/core/esm/Switch */ "./node_modules/@material-ui/core/esm/Switch/index.js");
/* harmony import */ var _material_ui_core_esm_TableHead__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @material-ui/core/esm/TableHead */ "./node_modules/@material-ui/core/esm/TableHead/index.js");
/* harmony import */ var _material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @material-ui/core/esm/TableRow */ "./node_modules/@material-ui/core/esm/TableRow/index.js");
/* harmony import */ var _material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @material-ui/core/esm/TableCell */ "./node_modules/@material-ui/core/esm/TableCell/index.js");
/* harmony import */ var _material_ui_core_esm_FormControl__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @material-ui/core/esm/FormControl */ "./node_modules/@material-ui/core/esm/FormControl/index.js");
/* harmony import */ var _material_ui_core_esm_Select__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @material-ui/core/esm/Select */ "./node_modules/@material-ui/core/esm/Select/index.js");
/* harmony import */ var _material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @material-ui/core/esm/MenuItem */ "./node_modules/@material-ui/core/esm/MenuItem/index.js");
/* harmony import */ var _material_ui_core_esm_InputLabel__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @material-ui/core/esm/InputLabel */ "./node_modules/@material-ui/core/esm/InputLabel/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _material_ui_lab_Alert__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @material-ui/lab/Alert */ "./node_modules/@material-ui/lab/esm/Alert/index.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../Axios */ "./frontend/src/components/Axios.js");
/* harmony import */ var _material_ui_core_styles__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @material-ui/core/styles */ "./node_modules/@material-ui/core/esm/styles/index.js");















function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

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
    formControl: {
      margin: theme.spacing(3),
      minWidth: 200
    },
    table: {
      minWidth: 650
    },
    switchBase: {
      '&$checked': {
        color: "#CC2900"
      },
      '&$checked + $track': {
        backgroundColor: "#CC2900"
      }
    },
    checked: {},
    track: {},
    timePicker: {
      minWidth: 150
    },
    button: {
      backgroundColor: "#d2691e",
      "&:hover": {
        backgroundColor: "#71310F"
      },
      marginTop: theme.spacing(3)
    }
  };
};

var ParametrePage =
/*#__PURE__*/
function (_Component) {
  _inherits(ParametrePage, _Component);

  function ParametrePage() {
    var _this;

    _classCallCheck(this, ParametrePage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ParametrePage).call(this));

    _this.handleInputHoraireChange = function (jour_id, horaire_name, e) {
      e.preventDefault();
      var jours = _this.state.jours;
      var jour = jours.find(function (jour) {
        return jour.id == jour_id;
      });

      switch (horaire_name) {
        case "debut_jour":
          jour.debut_jour = e.target.value;
          break;

        case "debutPause_midi":
          jour.debutPause_midi = e.target.value;
          break;

        case "finPause_midi":
          jour.finPause_midi = e.target.value;
          break;

        case "fin_jour":
          jour.fin_jour = e.target.value;
          break;

        default:
          break;
      }

      _this.setState({
        jours: jours,
        changement: true
      });
    };

    _this.handleSubmit = function () {
      var jours = _this.state.jours;
      var data = {
        lundi: jours[0],
        mardi: jours[1],
        mercredi: jours[2],
        jeudi: jours[3],
        vendredi: jours[4],
        samedi: jours[5],
        nb_semaineOuverte_rdv: _this.state.nb_semaineOuverte_rdv
      };

      _this.update_parametre(data);
    };

    _this.handleSelectSemaine = function (event) {
      _this.setState({
        nb_semaineOuverte_rdv: event.target.value,
        changement: true
      });
    };

    _this.handleInputCheckbox = function (jour_id, e) {
      var jours = _this.state.jours;
      jours.find(function (jour) {
        return jour.id == jour_id;
      }).jourOnOff = e.target.checked;

      _this.setState({
        jours: jours,
        changement: true
      });
    };

    _this.state = {
      jours: [],
      changement: false,
      nb_semaineOuverte_rdv: 0,
      errors: []
    };
    return _this;
  }

  _createClass(ParametrePage, [{
    key: "load_orthoParametre",
    value: function load_orthoParametre() {
      var _this2 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_17__["default"].get("/ortho/parametre/").then(function (response) {
        var data = response.data;
        var jours = [];
        jours.push(data.lundi);
        jours.push(data.mardi);
        jours.push(data.mercredi);
        jours.push(data.jeudi);
        jours.push(data.vendredi);
        jours.push(data.samedi);

        _this2.setState({
          jours: jours,
          nb_semaineOuverte_rdv: data.nb_semaineOuverte_rdv
        });
      })["catch"](function (error) {
        console.log(error.response);
      });
    }
  }, {
    key: "update_parametre",
    value: function update_parametre(data) {
      var _this3 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_17__["default"].put("/ortho/parametre/update/", data).then(function (response) {
        _this3.setState({
          errors: [],
          success: true,
          changement: false
        });

        setTimeout(function () {
          _this3.setState({
            success: false
          });
        }, 3000);
      })["catch"](function (error) {
        var errors = _this3.state.errors;
        errors.push("Heure incorrecte");

        _this3.setState({
          errors: errors,
          changement: false
        });
      });
    }
    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */

  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.load_orthoParametre();
    }
  }, {
    key: "render",
    value: function render() {
      var _this4 = this;

      var _this$state = this.state,
          jours = _this$state.jours,
          changement = _this$state.changement,
          errors = _this$state.errors;
      var classes = this.props.classes;
      return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Container__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: "mb-5"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement("h1", null, " Param\xE8tres"), this.state.success ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_lab_Alert__WEBPACK_IMPORTED_MODULE_16__["default"], {
        severity: "success"
      }, "Les modifications ont \xE9t\xE9 enregistr\xE9es") : "", errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_lab_Alert__WEBPACK_IMPORTED_MODULE_16__["default"], {
          severity: "error",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_FormControl__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.formControl
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_InputLabel__WEBPACK_IMPORTED_MODULE_13__["default"], {
        variant: "outlined",
        id: "select-plage-label"
      }, "Ouverture de la plage de rendez-vous:"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Select__WEBPACK_IMPORTED_MODULE_11__["default"], {
        labelId: "select-plage-label",
        onChange: this.handleSelectSemaine,
        id: "select-plage",
        value: this.state.nb_semaineOuverte_rdv
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 0
      }, "Ferm\xE9"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 1
      }, "1 semaine"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 2
      }, "2 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 3
      }, "3 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 4
      }, "4 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 5
      }, "5 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 6
      }, "6 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 7
      }, "7 semaines"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_12__["default"], {
        value: 8
      }, "8 semaines"))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableContainer__WEBPACK_IMPORTED_MODULE_2__["default"], null, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Table__WEBPACK_IMPORTED_MODULE_3__["default"], {
        className: classes.table,
        "aria-label": "simple table"
      }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableHead__WEBPACK_IMPORTED_MODULE_7__["default"], null, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Lundi"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Mardi"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Mercredi"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Jeudi"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Vendredi"), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], null, "Samedi"))), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableBody__WEBPACK_IMPORTED_MODULE_4__["default"], null, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Switch__WEBPACK_IMPORTED_MODULE_6__["default"], {
          checked: jour.jourOnOff,
          onChange: _this4.handleInputCheckbox.bind(_this4, jour.id),
          value: "jourOnOff",
          classes: {
            switchBase: classes.switchBase,
            track: classes.track,
            checked: classes.checked
          },
          inputProps: {
            'aria-label': 'primary checkbox'
          }
        }));
      })), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TextField__WEBPACK_IMPORTED_MODULE_5__["default"], {
          disabled: !jour.jourOnOff,
          id: "time",
          label: "D\xE9but de la journ\xE9e",
          type: "time",
          defaultValue: jour.debut_jour,
          className: classes.timePicker,
          InputLabelProps: {
            variant: "outlined"
          },
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "debut_jour")
        }));
      })), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TextField__WEBPACK_IMPORTED_MODULE_5__["default"], {
          disabled: !jour.jourOnOff,
          id: "time",
          label: "D\xE9but de la pause du midi",
          type: "time",
          defaultValue: jour.debutPause_midi,
          className: classes.timePicker,
          InputLabelProps: {
            variant: "outlined"
          },
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "debutPause_midi")
        }));
      })), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TextField__WEBPACK_IMPORTED_MODULE_5__["default"], {
          disabled: !jour.jourOnOff,
          id: "time",
          label: "Fin de la pause du midi",
          type: "time",
          defaultValue: jour.finPause_midi,
          className: classes.timePicker,
          InputLabelProps: {
            variant: "outlined"
          },
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "finPause_midi")
        }));
      })), react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableRow__WEBPACK_IMPORTED_MODULE_8__["default"], null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TableCell__WEBPACK_IMPORTED_MODULE_9__["default"], {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_TextField__WEBPACK_IMPORTED_MODULE_5__["default"], {
          disabled: !jour.jourOnOff,
          id: "time",
          label: "Fin de la journ\xE9e",
          type: "time",
          defaultValue: jour.fin_jour,
          className: classes.timePicker,
          InputLabelProps: {
            variant: "outlined"
          },
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "fin_jour")
        }));
      }))))), changement ? react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: classes.button,
        variant: "contained",
        onClick: this.handleSubmit
      }, "Enregistrer") : react__WEBPACK_IMPORTED_MODULE_14___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_1__["default"], {
        className: classes.button,
        variant: "contained",
        disabled: true
      }, "Enregistrer"));
    }
  }]);

  return ParametrePage;
}(react__WEBPACK_IMPORTED_MODULE_14__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Object(_material_ui_core_styles__WEBPACK_IMPORTED_MODULE_18__["withStyles"])(styles)(ParametrePage));

/***/ })

}]);
//# sourceMappingURL=11.a112c821.chunk.js.map