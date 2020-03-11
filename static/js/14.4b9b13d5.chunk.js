(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[14],{

/***/ "./frontend/src/components/Users/ResetPasswordPage.js":
/*!************************************************************!*\
  !*** ./frontend/src/components/Users/ResetPasswordPage.js ***!
  \************************************************************/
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





var ResetPasswordPage =
/*#__PURE__*/
function (_Component) {
  _inherits(ResetPasswordPage, _Component);

  function ResetPasswordPage() {
    var _this;

    _classCallCheck(this, ResetPasswordPage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ResetPasswordPage).call(this));

    _this.handleNewPassword = function (e) {
      e.preventDefault();
      var errors = [];

      if (_this.state.new_password != _this.state.password_confirm) {
        errors.push("Les mots de passe ne correspondent pas");
      } else if (_this.state.new_password == "" || _this.state.password_confirm == "") {
        errors.push("Veuillez remplir tous champs");
      }

      if (errors.length > 0) {
        _this.setState({
          errors: errors
        });

        return;
      }

      var data = {
        password: _this.state.new_password,
        uid: _this.props.match.params.uid,
        token: _this.props.match.params.token
      };

      _this.sendNewPassword(data);
    };

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.successMessage = function () {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "justify-content-md-center"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "auto"
      }, "Votre mot de passe a bien \xE9t\xE9 chang\xE9, vous pouvez \xE0 pr\xE9sent vous connecter")));
    };

    _this.state = {
      errors: [],
      resetPassword_reussi: false,
      new_password: "",
      password_confirm: ""
    };
    return _this;
  }
  /**
   * Envoie au serveur le nouveau mot de passe. Emet un message en cas d'erreur renvoyé
   * par le serveur
   * @param {object} data 
   */


  _createClass(ResetPasswordPage, [{
    key: "sendNewPassword",
    value: function sendNewPassword(data) {
      var _this2 = this;

      axios__WEBPACK_IMPORTED_MODULE_2___default.a.post("/auth/reset_password/", data).then(function (response) {
        _this2.setState({
          resetPassword_reussi: true
        });
      })["catch"](function (error) {
        var errors = [];

        if (error.response.data.new_password !== undefined) {
          errors.push(error.response.data.new_password);
        } else {
          errors.push("Opération impossible");
        }

        _this2.setState({
          errors: errors
        });

        console.log(error.response);
      });
    }
    /**
     * Traite le formulaire avant l'envoie au serveur, vérifie si les mots de passe
     * coincide, si tous les champs ont été remplis et prépare les data a envoyé
     * au serveur
     */

  }, {
    key: "render",
    value: function render() {
      var errors = this.state.errors;
      if (this.state.resetPassword_reussi) return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.successMessage, null);
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "justify-content-md-center"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        md: "4"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "mb-3"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("b", null, "   Changement de mot de passe "), " "), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, errors.map(function (error) {
        return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
          className: "alert alert-danger",
          role: "alert",
          key: error
        }, error);
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Saisissez votre nouveau Mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errors.length ? 'is-invalid' : "",
        type: "password",
        name: "new_password",
        placeholder: "Entrez votre mot de passe",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "password-bisID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Confirmez votre nouveau Mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        className: errors.length ? 'is-invalid' : "",
        type: "password",
        name: "password_confirm",
        placeholder: "Confirmez votre mot de passe",
        onChange: this.handleInputChange
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Button"], {
        variant: "primary",
        onClick: this.handleNewPassword
      }, "Enregistrer"))));
    }
  }]);

  return ResetPasswordPage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ResetPasswordPage);

/***/ })

}]);
//# sourceMappingURL=14.4b9b13d5.chunk.js.map