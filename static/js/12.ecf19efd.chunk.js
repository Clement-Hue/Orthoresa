(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[12],{

/***/ "./frontend/src/components/Axios.js":
/*!******************************************!*\
  !*** ./frontend/src/components/Axios.js ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _store_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./store/store */ "./frontend/src/components/store/store.js");
/* harmony import */ var _store_tokenStorage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./store/tokenStorage */ "./frontend/src/components/store/tokenStorage.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./store/actions/auth */ "./frontend/src/components/store/actions/auth.js");
/* harmony import */ var axios_auth_refresh__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! axios-auth-refresh */ "./node_modules/axios-auth-refresh/dist/index.min.js");
/* harmony import */ var axios_auth_refresh__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(axios_auth_refresh__WEBPACK_IMPORTED_MODULE_4__);





var BASE_URL = "http://localhost:8000/"; // à changer en production

var axiosAuth = axios__WEBPACK_IMPORTED_MODULE_0___default.a.create({
  baseUrl: BASE_URL,
  withCredentials: true
});
/**
 * Intercepte les requếte pour y mettre le token
 */

axiosAuth.interceptors.request.use(function (config) {
  var token = _store_tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].getToken();
  config.headers.Authorization = "Bearer ".concat(token);
  return config;
}, function (error) {
  Promise.reject(error);
});
/**
 * Essaye d'obtenir le nouveau token gràce au refresh token
 * Si le refresh token est invalide, l'utilisateur est déconnecté 
 * @param {*} failedRequest Requête échoué à retry
 */

var refreshAuthLogic = function refreshAuthLogic(failedRequest) {
  return axios__WEBPACK_IMPORTED_MODULE_0___default.a.post('/auth/jwt/refresh/', {
    'refresh': _store_tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].getRefreshToken()
  }).then(function (response) {
    _store_tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].storeToken(response.data.access);
    failedRequest.response.config.headers['Authorization'] = 'Bearer ' + _store_tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].getToken();
    return Promise.resolve();
  })["catch"](function (error) {
    _store_store__WEBPACK_IMPORTED_MODULE_1__["default"].dispatch(_store_actions_auth__WEBPACK_IMPORTED_MODULE_3__["logout"]());
    return Promise.reject();
  });
};

axios_auth_refresh__WEBPACK_IMPORTED_MODULE_4___default()(axiosAuth, refreshAuthLogic, {
  skipWhileRefreshing: false // default: true

});
/* harmony default export */ __webpack_exports__["default"] = (axiosAuth);

/***/ }),

/***/ "./frontend/src/components/Ortho_panel/Parametre/parametre.js":
/*!********************************************************************!*\
  !*** ./frontend/src/components/Ortho_panel/Parametre/parametre.js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var react_select__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-select */ "./node_modules/react-select/dist/react-select.browser.esm.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Axios */ "./frontend/src/components/Axios.js");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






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

    _this.handleSelectSemaine = function (nb_semainesSelected) {
      _this.setState({
        nb_semaineOuverte_rdv: nb_semainesSelected.value,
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

      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].get("/ortho/parametre/").then(function (response) {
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

      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].put("/ortho/parametre/update/", data).then(function (response) {
        _this3.setState({
          success: true,
          changement: false
        });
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

      var jours = this.state.jours;
      var changement = this.state.changement;
      var errors = this.state.errors;
      var options = [{
        label: "Fermé",
        value: 0
      }, {
        label: "1 semaine",
        value: 1
      }, {
        label: "2 semaines",
        value: 2
      }, {
        label: "3 semaines",
        value: 3
      }, {
        label: "4 semaines",
        value: 4
      }, {
        label: "5 semaines",
        value: 5
      }, {
        label: "6 semaines",
        value: 6
      }, {
        label: "7 semaines",
        value: 7
      }, {
        label: "8 semaines",
        value: 8
      }];
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "justify-content-md-center"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "11"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, " Param\xE8tres"), this.state.success ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Alert"], {
        variant: "success"
      }, "Les modifications ont \xE9t\xE9 enregistr\xE9es") : "", errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Alert"], {
          variant: "danger",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, "Ouverture de la plage de rendez-vous:", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_select__WEBPACK_IMPORTED_MODULE_2__["default"], {
        onChange: this.handleSelectSemaine,
        options: options,
        value: options.find(function (option) {
          return option.value == _this4.state.nb_semaineOuverte_rdv;
        }),
        menuPortalTarget: document.body
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Table"], {
        responsive: true,
        striped: true,
        bordered: true,
        hover: true,
        size: "sm"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("thead", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Lundi "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Mardi "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Mercredi "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Jeudi "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Vendredi "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", null, " Samedi "))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
          controlId: "jourOnOffid"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Check, {
          type: "checkbox",
          name: "jourOnOff",
          label: "On / Off",
          checked: jour.jourOnOff,
          onChange: _this4.handleInputCheckbox.bind(_this4, jour.id)
        })));
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
          controlId: "debut_jourID"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " D\xE9but de journ\xE9e:"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
          type: "time",
          name: "debut_jour",
          defaultValue: jour.debut_jour,
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "debut_jour")
        })));
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
          controlId: "debut_pauseID"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " D\xE9but de pause du midi:"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
          type: "time",
          name: "debutPause_midi",
          defaultValue: jour.debutPause_midi,
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "debutPause_midi")
        })));
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
          controlId: "fin_pauseID"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Fin de pause du midi: "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
          type: "time",
          name: "debutPause_midi",
          defaultValue: jour.finPause_midi,
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "finPause_midi")
        })));
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, jours.map(function (jour) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
          key: jour.id
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
          controlId: "fin_jourID"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Fin de journ\xE9e: "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
          type: "time",
          name: "fin_jour",
          defaultValue: jour.fin_jour,
          onChange: _this4.handleInputHoraireChange.bind(_this4, jour.id, "fin_jour")
        })));
      }))))), changement ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleSubmit
      }, "Enregistrer") : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        disabled: true
      }, "Enregistrer"))), ">"));
    }
  }]);

  return ParametrePage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ParametrePage);

/***/ })

}]);
//# sourceMappingURL=12.ecf19efd.chunk.js.map