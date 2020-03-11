(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[13],{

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






var ComptePage =
/*#__PURE__*/
function (_Component) {
  _inherits(ComptePage, _Component);

  function ComptePage() {
    var _this;

    _classCallCheck(this, ComptePage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ComptePage).call(this));

    _this.handleChangePassword = function () {
      var errors = [];
      if (_this.state.new_password !== _this.state.confirm_password) errors.push("Les mots de passe ne correspondent pas");

      if (errors.length > 0) {
        _this.setState({
          errors: errors
        });

        return;
      }

      var data = {
        old_password: _this.state.old_password,
        new_password: _this.state.new_password
      };

      _this.change_password(data);
    };

    _this.handleInputUserChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.state = {
      user: {},
      fields: {
        nom: false,
        prenom: false,
        email: false,
        numero_tel: false
      },
      errors: [],
      success_message: false,
      nom: "",
      prenom: "",
      email: "",
      numero_tel: "",
      old_password: "",
      new_password: "",
      confirm_password: ""
    };
    return _this;
  }
  /**
   * Charge du serveur les informations personnelles de l'utilisateur
   */


  _createClass(ComptePage, [{
    key: "load_userDetail",
    value: function load_userDetail() {
      var _this2 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].get('/auth/user/').then(function (response) {
        var user = response.data;

        _this2.setState({
          user: user,
          nom: user.nom,
          prenom: user.prenom,
          email: user.email,
          numero_tel: user.numero_tel
        });
      })["catch"](function (error) {
        console.log(error);
      });
    }
    /**
     * Envoie au serveur le nouveau et ancine mot de passe afin de le changer 
     * @param {object} data 
     */

  }, {
    key: "change_password",
    value: function change_password(data) {
      var _this3 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].put("/auth/user/change_password/", data).then(function (response) {
        _this3.setState({
          success_message: true,
          errors: [],
          old_password: "",
          new_password: "",
          confirm_password: ""
        });

        setTimeout(function () {
          _this3.setState({
            success_message: false
          });
        }, 3000);
      })["catch"](function (error) {
        var errors = [];

        if (error.response.data.new_password !== undefined) {
          errors.push(error.response.data.new_password[0]); // Renvoie le message d'erreur du serveur
        } else {
          errors.push("Une erreur inconnue est survenue");
        }

        _this3.setState({
          errors: errors
        });

        setTimeout(function () {
          _this3.setState({
            errors: []
          });
        }, 3000);
        console.log(error.response);
      });
    }
    /**
     * Vérfie que l'ancien mot de passe est bon, si oui, change le mot
     * de passe de l'utilisateur
     */

  }, {
    key: "handleEditValidate",

    /**
     * Envoie au serveur les données changé par l'utilisateur lorsqu'il clique sur le logo
     * de check.
     * Il peut changer son nom, prénom, email et numéro de téléphone 
     * @param {str} field: nom du champ ("nom","prenom","email","numero_tel") 
     */
    value: function handleEditValidate(field) {
      var _this4 = this;

      var user = _objectSpread({}, this.state.user);

      var fields = _objectSpread({}, this.state.fields);

      fields[field] = false;
      user[field] = this.state[field];
      _Axios__WEBPACK_IMPORTED_MODULE_3__["default"].put("/auth/user/update/", user).then(function (response) {
        _this4.setState({
          success_message: true,
          fields: fields,
          errors: [],
          user: user
        });

        setTimeout(function () {
          _this4.setState({
            success_message: false
          });
        }, 3000);
      })["catch"](function (error) {
        var errors = [];
        if (errors.length === 0) errors.push("Une erreur est survenue");

        _this4.setState({
          fields: fields,
          errors: errors
        });

        setTimeout(function () {
          _this4.setState({
            errors: []
          });
        }, 3000);
      });
    }
    /**
     * Ferme l'input d'edition 
     * @param {str} field 
     */

  }, {
    key: "handleEditAnnulate",
    value: function handleEditAnnulate(field) {
      var fields = _objectSpread({}, this.state.fields);

      fields[field] = false;
      this.setState({
        fields: fields
      });
    }
    /**
     * Permet à l'utilisateur d'éditer son nom, prénoom, email et numéro de tel quand il
     * clique sur le pencil
     */

  }, {
    key: "handleEdit",
    value: function handleEdit(field) {
      var fields = _objectSpread({}, this.state.fields);

      fields[field] = true;
      this.setState({
        fields: fields
      });
    }
    /**
     * @param  {} e 
     * Met à jour les states du formulaire en cas d'événemnt onChange 
     */

  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps, prevState) {
      if (prevState.success_message === true) {
        this.setState({
          success_message: false
        });
      }
    }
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
      var errors = this.state.errors;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Container, {
        id: "left-tabs-example",
        defaultActiveKey: "param_compte"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "mt-3 "
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "2"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"], {
        justify: true,
        variant: "pills",
        className: "flex-column"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        eventKey: "param_compte"
      }, " Param\xE8tre du compte"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Nav"].Link, {
        eventKey: "password_change"
      }, "Changer de mot de passe"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "8"
      }, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Alert"], {
          variant: "danger",
          key: error
        }, error);
      }), this.state.success_message ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Alert"], {
        variant: "success"
      }, "Modification prit en compte") : "", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Content, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Pane, {
        eventKey: "param_compte"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Table"], {
        responsive: true,
        striped: true,
        bordered: true,
        hover: true
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("colgroup", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("col", {
        width: "30%"
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("col", {
        width: "60%"
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("col", {
        width: "10%"
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("thead", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", {
        className: "bg-light-gray"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", {
        colSpan: "2"
      }, " Informations personnelles "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", {
        colSpan: "1"
      }, " Modifier "))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.nom ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "nom",
        type: "text",
        defaultValue: user.nom,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate.bind(this, "nom")
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoX"], {
        className: "cursor-pointer",
        onClick: this.handleEditAnnulate.bind(this, "nom")
      }), " ") : user.nom), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "nom")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Pr\xE9nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.prenom ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "prenom",
        type: "text",
        defaultValue: user.prenom,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate.bind(this, "prenom")
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoX"], {
        className: "cursor-pointer",
        onClick: this.handleEditAnnulate.bind(this, "prenom")
      }), " ") : user.prenom), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "prenom")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Email"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.email ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "email",
        type: "text",
        defaultValue: user.email,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate.bind(this, "email")
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoX"], {
        className: "cursor-pointer",
        onClick: this.handleEditAnnulate.bind(this, "email")
      }), " ") : user.email), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "email")
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Num\xE9ro de t\xE9l\xE9phone"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, " ", fields.numero_tel ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, " ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
        name: "numero_tel",
        type: "text",
        defaultValue: user.numero_tel,
        onChange: this.handleInputUserChange
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoCheck"], {
        className: "cursor-pointer",
        onClick: this.handleEditValidate.bind(this, "numero_tel")
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoX"], {
        className: "cursor-pointer",
        onClick: this.handleEditAnnulate.bind(this, "numero_tel")
      }), " ") : user.numero_tel), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_icons_go__WEBPACK_IMPORTED_MODULE_2__["GoPencil"], {
        className: "cursor-pointer",
        onClick: this.handleEdit.bind(this, "numero_tel")
      })))))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Pane, {
        eventKey: "password_change"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "old-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, " Mot de passe actuel"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        value: this.state.old_password,
        name: "old_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputUserChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "new-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Nouveau mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        value: this.state.new_password,
        name: "new_password",
        placeholder: "Entrez votre nouveau mot de passe",
        onChange: this.handleInputUserChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "confirm-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Confirmez le mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        value: this.state.confirm_password,
        name: "confirm_password",
        placeholder: "Confirmez votre nouveau mot de passe",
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
//# sourceMappingURL=13.71bb0bbe.chunk.js.map