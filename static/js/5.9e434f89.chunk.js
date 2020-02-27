(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[5],{

/***/ "./frontend/src/components/Header/Header.js":
/*!**************************************************!*\
  !*** ./frontend/src/components/Header/Header.js ***!
  \**************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _NavigationBar__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./NavigationBar */ "./frontend/src/components/Header/NavigationBar.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





var Header = /*#__PURE__*/function (_Component) {
  _inherits(Header, _Component);

  function Header() {
    _classCallCheck(this, Header);

    return _possibleConstructorReturn(this, _getPrototypeOf(Header).apply(this, arguments));
  }

  _createClass(Header, [{
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("header", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_NavigationBar__WEBPACK_IMPORTED_MODULE_1__["default"], null));
    }
  }]);

  return Header;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Header);

/***/ }),

/***/ "./frontend/src/components/Header/NavigationBar.js":
/*!*********************************************************!*\
  !*** ./frontend/src/components/Header/NavigationBar.js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router-dom/esm/react-router-dom.js");
/* harmony import */ var _Routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Routes */ "./frontend/src/components/Routes.js");
/* harmony import */ var _Users_ConnectModal__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Users/ConnectModal */ "./frontend/src/components/Users/ConnectModal.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../store/actions/auth */ "./frontend/src/components/store/actions/auth.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! secure-ls */ "./node_modules/secure-ls/dist/secure-ls.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(secure_ls__WEBPACK_IMPORTED_MODULE_7__);
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }










var NavigationBar = /*#__PURE__*/function (_Component) {
  _inherits(NavigationBar, _Component);

  function NavigationBar() {
    var _getPrototypeOf2;

    var _temp, _this;

    _classCallCheck(this, NavigationBar);

    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }

    return _possibleConstructorReturn(_this, (_temp = _this = _possibleConstructorReturn(this, (_getPrototypeOf2 = _getPrototypeOf(NavigationBar)).call.apply(_getPrototypeOf2, [this].concat(args))), _this.handleDeconnexion = function () {
      _this.props.logout();

      _this.props.history.push(_Routes__WEBPACK_IMPORTED_MODULE_4__["default"].home);
    }, _temp));
  }

  _createClass(NavigationBar, [{
    key: "render",
    value: function render() {
      var ls = new secure_ls__WEBPACK_IMPORTED_MODULE_7___default.a();
      var is_ortho = ls.get("role") === "orthophoniste";
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Navbar"], {
        bg: "dark",
        expand: "lg"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Navbar"].Brand, {
        as: react_router_dom__WEBPACK_IMPORTED_MODULE_3__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_4__["default"].home
      }, "Accueil"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Navbar"].Toggle, {
        "aria-controls": "basic-navbar-nav"
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Navbar"].Collapse, {
        id: "basic-navbar-nav"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"], {
        className: "mr-auto"
      }, this.props.isAuthenticated ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, !is_ortho ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        as: react_router_dom__WEBPACK_IMPORTED_MODULE_3__["NavLink"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_4__["default"].rendezVous
      }, "Rendez vous") : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        as: react_router_dom__WEBPACK_IMPORTED_MODULE_3__["NavLink"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_4__["default"].Ortho_panel.agenda
      }, "Agenda"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        as: react_router_dom__WEBPACK_IMPORTED_MODULE_3__["NavLink"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_4__["default"].Ortho_panel.listePatient
      }, "Liste des patients"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        as: react_router_dom__WEBPACK_IMPORTED_MODULE_3__["NavLink"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_4__["default"].Ortho_panel.parametre
      }, "Param\xE8tres")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "link",
        onClick: this.handleDeconnexion
      }, " D\xE9connexion")) : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_Users_ConnectModal__WEBPACK_IMPORTED_MODULE_5__["default"], null))));
    }
  }]);

  return NavigationBar;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

var mapStateToProps = function mapStateToProps(state) {
  return {
    isAuthenticated: state.isAuthenticated
  };
};

var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    logout: function logout() {
      return dispatch(_store_actions_auth__WEBPACK_IMPORTED_MODULE_6__["logout"]());
    }
  };
};

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps, mapDispatchToProps)(Object(react_router_dom__WEBPACK_IMPORTED_MODULE_3__["withRouter"])(NavigationBar)));

/***/ }),

/***/ "./frontend/src/components/Users/ConnectModal.js":
/*!*******************************************************!*\
  !*** ./frontend/src/components/Users/ConnectModal.js ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _SousModal_Connexion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SousModal/Connexion */ "./frontend/src/components/Users/SousModal/Connexion.js");
/* harmony import */ var _SousModal_Inscription__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SousModal/Inscription */ "./frontend/src/components/Users/SousModal/Inscription.js");
/* harmony import */ var _SousModal_ResetPassword__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SousModal/ResetPassword */ "./frontend/src/components/Users/SousModal/ResetPassword.js");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }







var ConnectModal = /*#__PURE__*/function (_Component) {
  _inherits(ConnectModal, _Component);

  function ConnectModal() {
    var _this;

    _classCallCheck(this, ConnectModal);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ConnectModal).call(this));

    _this.showModal = function (modalName) {
      _this.setState({
        modalName: modalName
      });
    };

    _this.switchModal = function (_ref) {
      var modal = _ref.modal;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, _this.SOUS_MODAL[modal]);
    };

    _this.handleClose = function () {
      return _this.setState({
        show: false
      });
    };

    _this.handleShow = function () {
      return _this.setState({
        modalName: 'connexion',
        show: true
      });
    };

    _this.state = {
      show: false,
      modalName: 'connexion'
    };
    _this.SOUS_MODAL = {
      connexion: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_SousModal_Connexion__WEBPACK_IMPORTED_MODULE_2__["default"], {
        showModal: _this.showModal
      }),
      inscription: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_SousModal_Inscription__WEBPACK_IMPORTED_MODULE_3__["default"], {
        handleClose: _this.handleClose
      }),
      resetPassword: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_SousModal_ResetPassword__WEBPACK_IMPORTED_MODULE_4__["default"], null)
    };
    return _this;
  }
  /**
   * Définie le modal à afficher
   * @param modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
   */


  _createClass(ConnectModal, [{
    key: "render",
    value: function render() {
      var show = this.state.show;
      var modalName = this.state.modalName;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleShow
      }, "Connexion"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"], {
        show: show,
        onHide: this.handleClose,
        animation: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.switchModal, {
        modal: modalName
      })));
    }
  }]);

  return ConnectModal;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ConnectModal);

/***/ }),

/***/ "./frontend/src/components/Users/SousModal/Connexion.js":
/*!**************************************************************!*\
  !*** ./frontend/src/components/Users/SousModal/Connexion.js ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../store/actions/auth */ "./frontend/src/components/store/actions/auth.js");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var Connexion = /*#__PURE__*/function (_Component) {
  _inherits(Connexion, _Component);

  function Connexion() {
    var _this;

    _classCallCheck(this, Connexion);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Connexion).call(this));

    _this.handleSubmit = function (e) {
      var errors = [];

      _this.props.authLogin(_this.state.email, _this.state.password)["catch"](function (error) {
        console.log(error.response);
        errors.push("L'adresse mail ou le mot de passe est incorrect");

        _this.setState({
          errors: errors
        });
      });
    };

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.state = {
      eamil: '',
      password: '',
      errors: []
    };
    return _this;
  }
  /**
   * Vérifie le formulaire de authLogin et envoie à la Base de donnée pour se connecté
   * @param  {} e
   */


  _createClass(Connexion, [{
    key: "render",
    value: function render() {
      var _this2 = this;

      var errors = this.state.errors;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Header, {
        closeButton: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Title, null, " Connexion")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
          className: "alert alert-danger",
          role: "alert",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Adresse mail"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errors.length ? 'is-invalid' : "",
        type: "email",
        name: "email",
        placeholder: "Entrez votre adresse mail",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errors.length ? 'is-invalid' : "",
        type: "password",
        name: "password",
        placeholder: "Entrez votre mot de passe",
        onChange: this.handleInputChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Text, {
        className: "text-muted"
      }, "Mot de passe oubli\xE9 ?", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        size: "sm",
        variant: "link",
        onClick: function onClick() {
          return _this2.props.showModal('resetPassword');
        }
      }, "cliquez ici"))))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Footer, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "link",
        onClick: function onClick() {
          return _this2.props.showModal('inscription');
        }
      }, "S'enregistrer"), this.props.loading ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        disabled: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Spinner"], {
        as: "span",
        animation: "border",
        size: "sm",
        role: "status",
        "aria-hidden": "true"
      }), "Chargement...") : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleSubmit
      }, "Connexion")));
    }
  }]);

  return Connexion;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

var mapStateToProps = function mapStateToProps(state) {
  return {
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    error: state.error
  };
};

var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    authLogin: function authLogin(email, password) {
      return dispatch(_store_actions_auth__WEBPACK_IMPORTED_MODULE_3__["authLogin"](email, password));
    }
  };
};

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps, mapDispatchToProps)(Connexion));

/***/ }),

/***/ "./frontend/src/components/Users/SousModal/Inscription.js":
/*!****************************************************************!*\
  !*** ./frontend/src/components/Users/SousModal/Inscription.js ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





var Inscription = /*#__PURE__*/function (_Component) {
  _inherits(Inscription, _Component);

  function Inscription() {
    var _this;

    _classCallCheck(this, Inscription);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Inscription).call(this));

    _this.successMessage = function () {
      var orthoIsncription = _this.state.orthoIsncription;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Header, {
        closeButton: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Title, null, " Inscription r\xE9ussie")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, null, "Un email vous sera envoy\xE9 lorsque ", orthoIsncription ? "l'administrateur" : "votre orthophoniste ", " aura valid\xE9 votre inscription"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Footer, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: _this.props.handleClose
      }, "Fermer")));
    };

    _this.handleOrthoInscription = function () {
      _this.setState({
        orthoIsncription: true
      });
    };

    _this.handleInscription = function (e) {
      e.preventDefault();
      var errors = [];
      var errorIndicator = {
        password: false
      };

      if (_this.state.password_confirm != _this.state.password) {
        errorIndicator.password = true;
        errors.push("Les mots de passe ne correspondent pas");
      }

      ["email", "nom", "prenom", "password"].forEach(function (field) {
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
        numero_tel: _this.state.numero_tel,
        ortho: _this.state.ortho,
        password: _this.state.password
      };

      _this.inscription(data);
    };

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.state = {
      email: '',
      password: '',
      password_confirm: '',
      nom: '',
      prenom: '',
      numero_tel: '',
      errors: [],
      errorIndicator: {
        password: false,
        email: false,
        nom: false,
        prenom: false
      },
      inscription_reussi: false,
      orthoIsncription: false,
      liste_ortho: [],
      ortho: 0
    };
    return _this;
  }
  /**
   * Inscrit l'utilistaeur dans la Base de donnée ou émet un erreur en cas
   * d'adresse mail déjà utilisé, ou mot de passe trop faible
   * @param {*} nom: nom de l'utilisateur
   * @param {*} prenom: prénom de l'utilisateur 
   * @param {*} email: email de l'utilisateur 
   * @param {*} numero_tel numéro de téléphone de l'utilisateur (facultatif) 
   * @param {*} password: mot de passe de l'utilisateur 
   */


  _createClass(Inscription, [{
    key: "inscription",
    value: function inscription(data) {
      var _this2 = this;

      var errors = [];
      var url = "/auth/registration/";

      if (this.state.orthoIsncription) {
        url = "/auth/registration/ortho/";
        delete data.ortho;
      }

      axios__WEBPACK_IMPORTED_MODULE_2___default.a.post(url, data).then(function (response) {
        _this2.setState({
          inscription_reussi: true
        });
      })["catch"](function (error) {
        var errorIndicator = {
          email: false,
          password: false
        };

        if (error.response.data.email !== undefined) {
          errorIndicator.email = true;
          errors.push("Cette adresse mail existe déjà");
        }

        if (error.response.data.password !== undefined) {
          errorIndicator.password = true;
          errors.push(error.response.data.password[0]); // Renvoie le message d'erreur du serveur
        }

        if (error.response.data.numero_tel !== undefined) {
          errorIndicator.numero_tel = true;
          errors.push("Le numéro de téléphone est incorrect");
        }

        _this2.setState({
          errorIndicator: errorIndicator,
          errors: errors
        });

        console.log(error.response);
      });
    }
    /**
     * Charge la liste des orthophonistes disponible que le patient
     * doit choisir lors de l'inscription. 
     * Par défault le premier de la liste affiché est selectionné (affecté au state ortho)
     */

  }, {
    key: "load_ortho",
    value: function load_ortho() {
      var _this3 = this;

      axios__WEBPACK_IMPORTED_MODULE_2___default.a.get('/auth/liste_ortho/').then(function (response) {
        var liste_ortho = response.data;

        _this3.setState({
          liste_ortho: liste_ortho,
          ortho: liste_ortho[0].id
        });
      })["catch"](function (error) {
        return console.log(error);
      });
    }
    /**
     * Message affiché quand l'utilisateur a réussi son inscription
     */

  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.load_ortho();
    }
  }, {
    key: "render",
    value: function render() {
      var errorIndicator = this.state.errorIndicator;
      var inscription_reussi = this.state.inscription_reussi;
      var errors = this.state.errors;
      var liste_ortho = this.state.liste_ortho;
      var orthoIsncription = this.state.orthoIsncription;
      if (inscription_reussi) return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.successMessage, null);
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Header, {
        closeButton: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Title, null, "Inscrivez-vous", orthoIsncription ? "" : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "small-text text-muted "
      }, "Vous \xEAtes orthophoniste ?", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "link",
        className: "py-0",
        onClick: this.handleOrthoInscription
      }, "cliquez ici")))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
          className: "alert alert-danger",
          role: "alert",
          key: error
        }, error);
      }), orthoIsncription ? "" : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "patientID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Selectionnez votre orthophoniste "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        as: "select",
        name: "ortho",
        onChange: this.handleInputChange
      }, liste_ortho.map(function (ortho, key) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("option", {
          value: ortho.id,
          key: key
        }, " ", ortho.prenom, " ", ortho.nom, " ");
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "nomID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.nom ? 'is-invalid' : "",
        type: "text",
        name: "nom",
        placeholder: "Entrez votre nom",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "nomID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Pr\xE9nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.prenom ? 'is-invalid' : "",
        type: "text",
        name: "prenom",
        placeholder: "Entrez votre pr\xE9nom",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Adresse mail"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.email ? 'is-invalid' : "",
        type: "email",
        name: "email",
        placeholder: "Entrez votre adresse mail",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Num\xE9ro de t\xE9l\xE9phone (Optionnel)"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.numero_tel ? 'is-invalid' : "",
        type: "text",
        name: "numero_tel",
        placeholder: "Entrez votre num\xE9ro de t\xE9l\xE9phone",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.password ? 'is-invalid' : "",
        type: "password",
        name: "password",
        placeholder: "Entrez votre mot de passe",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Confirmez votre mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errorIndicator.password ? 'is-invalid' : "",
        type: "password",
        name: "password_confirm",
        placeholder: "Confirmez votre mot de passe",
        onChange: this.handleInputChange
      })))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Footer, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleInscription
      }, "S'enregistrer")));
    }
  }]);

  return Inscription;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (Inscription);

/***/ }),

/***/ "./frontend/src/components/Users/SousModal/ResetPassword.js":
/*!******************************************************************!*\
  !*** ./frontend/src/components/Users/SousModal/ResetPassword.js ***!
  \******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





var ResetPassword = /*#__PURE__*/function (_Component) {
  _inherits(ResetPassword, _Component);

  function ResetPassword() {
    var _this2 = this;

    var _this;

    _classCallCheck(this, ResetPassword);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ResetPassword).call(this));

    _this.handleResetPassword = function (e) {
      e.preventDefault();
      var errors = [];
      var data = {
        email: _this.state.email
      };

      if (_this.state.email == "") {
        errors.push("Veuillez saisir une adresse mail");
      }

      if (errors.length > 0) {
        _this.setState({
          errors: errors
        });

        return;
      }

      _this.resetPassword(data);
    };

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.switchAffichage = function (_ref) {
      var item = _ref.item;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, {
        form: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_this2.resetPasswordForm, null),
        successMessage: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_this2.successMessage, null),
        loading: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, {
          className: "d-flex py-5 justify-content-center"
        }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Spinner"], {
          animation: "border"
        }), ",")
      }[item]);
    };

    _this.successMessage = function () {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, null, "Un email a \xE9t\xE9 envoy\xE9 \xE0 votre adresse mail pour r\xE9nitialiser votre mot de passe");
    };

    _this.resetPasswordForm = function () {
      var errors = _this.state.errors;
      var email = _this.state.email;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Body, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
          className: "alert alert-danger",
          role: "alert",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "emailID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Veuillez saisir votre adresse mail"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errors.length ? 'is-invalid' : "",
        defaultValue: email,
        type: "email",
        name: "email",
        placeholder: "Entrez votre adresse mail",
        onChange: _this.handleInputChange
      })))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Footer, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        onClick: _this.handleResetPassword
      }, "Envoyer")));
    };

    _this.state = {
      email: "",
      errors: [],
      item: "form"
    };
    return _this;
  }
  /**
   * Envoie l'adresse mail au serveur
   * Affiche message d'erreur si l'adresse mail est non trouvé ou autre problème
   * Affiche le message de succé si tout c'est bien passé 
   * @param {*} data: adresse mail a envoyé au serveur
   */


  _createClass(ResetPassword, [{
    key: "resetPassword",
    value: function resetPassword(data) {
      var _this3 = this;

      this.setState({
        item: "loading"
      });
      axios__WEBPACK_IMPORTED_MODULE_2___default.a.post("/auth/initiate_reset_password/", data).then(function (response) {
        _this3.setState({
          item: "successMessage"
        });
      })["catch"](function (error) {
        var errors = [];

        if (error.response.status == 404) {
          errors.push("Adresse mail non trouvé");
        } else if (error.response.data.email !== undefined) {
          errors.push(error.response.data.email);
        }

        _this3.setState({
          errors: errors,
          item: "form"
        });

        console.log(error);
      });
    }
    /**
     * Vérifie le formulaire de reset password.
     * Emet une erreur si le champ est envoyé vide
     */

  }, {
    key: "render",
    value: function render() {
      var item = this.state.item;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Header, {
        closeButton: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Modal"].Title, null, "R\xE9cup\xE9ration de mot de passe")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.switchAffichage, {
        item: item
      }));
    }
  }]);

  return ResetPassword;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ResetPassword);

/***/ })

}]);
//# sourceMappingURL=5.9e434f89.chunk.js.map