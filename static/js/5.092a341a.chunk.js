(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[5],{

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
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Axios */ "./frontend/src/components/Axios.js");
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





var ComptePage = /*#__PURE__*/function (_Component) {
  _inherits(ComptePage, _Component);

  function ComptePage() {
    var _this;

    _classCallCheck(this, ComptePage);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(ComptePage).call(this));

    _this.handleInputChange = function (e) {
      e.preventDefault();

      _this.setState(_defineProperty({}, e.target.name, e.target.value));
    };

    _this.state = {
      user: {}
    };
    return _this;
  }

  _createClass(ComptePage, [{
    key: "load_userDetail",
    value: function load_userDetail() {
      var _this2 = this;

      _Axios__WEBPACK_IMPORTED_MODULE_2__["default"].get('/auth/user/').then(function (response) {
        var user = response.data;

        _this2.setState({
          user: user
        });
      })["catch"](function (error) {
        console.log(error);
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
        colSpan: "2"
      }, "Informations personnelles"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, user.nom)), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Pr\xE9nom"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, user.prenom)), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Email"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, user.email)), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, "Num\xE9ro de t\xE9l\xE9phone"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, user.numero_tel))))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Tab"].Pane, {
        eventKey: "password-change"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, "Changement de mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "old-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Ancien mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "old_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "new-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Nouveau mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "new_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputChange
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Group, {
        controlId: "confirm-passwordID"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Label, null, "Confirmez le mot de passe"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Form"].Control, {
        type: "password",
        name: "confirm_password",
        placeholder: "Entrez votre ancien mot de passe",
        onChange: this.handleInputChange
      })))))))));
    }
  }]);

  return ComptePage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (ComptePage);

/***/ }),

/***/ "./node_modules/axios-auth-refresh/dist/index.min.js":
/*!***********************************************************!*\
  !*** ./node_modules/axios-auth-refresh/dist/index.min.js ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports=function(t){var n={};function u(e){if(n[e])return n[e].exports;var r=n[e]={i:e,l:!1,exports:{}};return t[e].call(r.exports,r,r.exports,u),r.l=!0,r.exports}return u.m=t,u.c=n,u.d=function(e,r,t){u.o(e,r)||Object.defineProperty(e,r,{enumerable:!0,get:t})},u.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},u.t=function(r,e){if(1&e&&(r=u(r)),8&e)return r;if(4&e&&"object"==typeof r&&r&&r.__esModule)return r;var t=Object.create(null);if(u.r(t),Object.defineProperty(t,"default",{enumerable:!0,value:r}),2&e&&"string"!=typeof r)for(var n in r)u.d(t,n,function(e){return r[e]}.bind(null,n));return t},u.n=function(e){var r=e&&e.__esModule?function(){return e.default}:function(){return e};return u.d(r,"a",r),r},u.o=function(e,r){return Object.prototype.hasOwnProperty.call(e,r)},u.p="",u(u.s=0)}([function(e,r,t){"use strict";Object.defineProperty(r,"__esModule",{value:!0});var o=t(1),s={skipInstances:[],refreshCall:void 0,requestQueueInterceptorId:void 0};r.default=function(t,n,u){if(void 0===u&&(u={}),"function"!=typeof n)throw new Error("axios-auth-refresh requires `refreshAuthCall` to be a function that returns a promise.");return t.interceptors.response.use(function(e){return e},function(e){if(u=o.mergeOptions(o.defaultOptions,u),!o.shouldInterceptError(e,u,t,s))return Promise.reject(e);s.skipInstances.push(t);var r=o.createRefreshCall(e,n,s);return o.createRequestQueueInterceptor(t,s,u),r.finally(function(){return o.unsetCache(t,s)}).catch(function(e){return Promise.reject(e)}).then(function(){return o.resendFailedRequest(e,o.getRetryInstance(t,u))})})}},function(e,r,t){"use strict";var n=this&&this.__assign||function(){return(n=Object.assign||function(e){for(var r,t=1,n=arguments.length;t<n;t++)for(var u in r=arguments[t])Object.prototype.hasOwnProperty.call(r,u)&&(e[u]=r[u]);return e}).apply(this,arguments)};Object.defineProperty(r,"__esModule",{value:!0});var u=t(2);r.defaultOptions={statusCodes:[401],skipWhileRefreshing:!0},r.mergeOptions=function(e,r){return n(n({},e),r)},r.shouldInterceptError=function(e,r,t,n){return!!e&&((!e.config||!e.config.skipAuthRefresh)&&(!(!e.response||!r.statusCodes.includes(parseInt(e.response.status)))&&(!r.skipWhileRefreshing||!n.skipInstances.includes(t))))},r.createRefreshCall=function(e,r,t){return t.refreshCall||(t.refreshCall=r(e),"function"==typeof t.refreshCall.then)?t.refreshCall:(console.warn("axios-auth-refresh requires `refreshTokenCall` to return a promise."),Promise.reject())},r.createRequestQueueInterceptor=function(e,r,t){return void 0===r.requestQueueInterceptorId&&(r.requestQueueInterceptorId=e.interceptors.request.use(function(e){return r.refreshCall.catch(function(){throw new u.default.Cancel("Request call failed")}).then(function(){return t.onRetry?t.onRetry(e):e})})),r.requestQueueInterceptorId},r.unsetCache=function(r,e){r.interceptors.request.eject(e.requestQueueInterceptorId),e.requestQueueInterceptorId=void 0,e.refreshCall=void 0,e.skipInstances=e.skipInstances.filter(function(e){return e!==r})},r.getRetryInstance=function(e,r){return r.retryInstance||e},r.resendFailedRequest=function(e,r){return e.config.skipAuthRefresh=!0,r(e.response.config)}},function(e,r){e.exports=__webpack_require__(/*! axios */ "./node_modules/axios/index.js")}]);

/***/ })

}]);
//# sourceMappingURL=5.092a341a.chunk.js.map