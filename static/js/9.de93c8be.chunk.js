(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[9],{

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

/***/ "./frontend/src/components/Users/ComptePage.js":
/*!*****************************************************!*\
  !*** ./frontend/src/components/Users/ComptePage.js ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var react_icons_go__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-icons/go */ "./node_modules/react-icons/go/index.esm.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Axios */ "./frontend/src/components/Axios.js");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var ComptePage = /*#__PURE__*/function (_Component) {
  _inherits(ComptePage, _Component);

  function ComptePage() {
    var _this;

    _classCallCheck(this, ComptePage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ComptePage).call(this));

    _this.handleChangePassword = function () {};

    _this.handleEditValidate = function () {
      _this.setState({
        fields: {
          nom: false,
          prenom: false,
          email: false,
          numero_tel: false
        }
      });
    };

    _this.handleInputUserChange = function (e) {
      e.preventDefault();
      var user = _this.state.user;
      user[e.target.name] = e.target.value;

      _this.setState({
        user: user
      });
    };

    _this.state = {
      user: {},
      fields: {
        nom: false,
        prenom: false,
        email: false,
        numero_tel: false
      }
    };
    return _this;
  }

  _createClass(ComptePage, [{
    key: "load_userDetail",
    value: function load_userDetail() {
      var _this2 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].get('/auth/user/').then(function (response) {
        var user = response.data;

        _this2.setState({
          user: user
        });
      })["catch"](function (error) {
        console.log(error);
      });
    }
    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */

  }, {
    key: "handleEdit",

    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */
    value: function handleEdit(field) {
      var fields = this.state.fields;
      fields[field] = !fields[field];
      this.setState({
        fields: fields
      });
    }
    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */

  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.load_userDetail();
    }
  }, {
    key: "render",
    value: function render() {
      var user = this.state.user;
      var fields = this.state.fields;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Container, {
        id: "left-tabs-example",
        defaultActiveKey: "info_perso"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "mt-3 "
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "2"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"], {
        justify: true,
        variant: "pills",
        className: "flex-column"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        className: "border-top",
        eventKey: "info_perso"
      }, "Informations personnelles"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        className: "border-bottom",
        eventKey: "password-change"
      }, "Changer de mot de passe"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "8"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Content, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Pane, {
        eventKey: "info_perso"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Table"], {
        responsive: true,
        striped: true,
        bordered: true,
        hover: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("thead", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", {
        className: "bg-light-gray"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", {
        colSpan: "3"
      }, "Informations personnelles"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.nom ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "nom",
        type: "text",
        defaultValue: user.nom,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate
      }), " ") : user.nom), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "nom")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Pr\xE9nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.prenom ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "prenom",
        type: "text",
        value: user.prenom,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate
      }), " ") : user.prenom), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "prenom")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Email"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.email ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "email",
        type: "text",
        value: user.email,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate
      }), " ") : user.email), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "email")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Num\xE9ro de t\xE9l\xE9phone"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.numero_tel ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "numero_tel",
        type: "text",
        value: user.numero_tel,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate
      }), " ") : user.numero_tel), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "numero_tel")
      })))))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Pane, {
        eventKey: "password-change"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "old-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Ancien mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "old_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputUserChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "new-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Nouveau mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "new_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputUserChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "confirm-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Confirmez le mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "confirm_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputUserChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleChangePassword
      }, "Enregistrer"))))))));
    }
  }]);

  return ComptePage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ComptePage);

/***/ })

}]);
//# sourceMappingURL=9.de93c8be.chunk.js.map