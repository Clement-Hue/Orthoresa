/******/ (function(modules) { // webpackBootstrap
/******/ 	// install a JSONP callback for chunk loading
/******/ 	function webpackJsonpCallback(data) {
/******/ 		var chunkIds = data[0];
/******/ 		var moreModules = data[1];
/******/ 		var executeModules = data[2];
/******/
/******/ 		// add "moreModules" to the modules object,
/******/ 		// then flag all "chunkIds" as loaded and fire callback
/******/ 		var moduleId, chunkId, i = 0, resolves = [];
/******/ 		for(;i < chunkIds.length; i++) {
/******/ 			chunkId = chunkIds[i];
/******/ 			if(Object.prototype.hasOwnProperty.call(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 				resolves.push(installedChunks[chunkId][0]);
/******/ 			}
/******/ 			installedChunks[chunkId] = 0;
/******/ 		}
/******/ 		for(moduleId in moreModules) {
/******/ 			if(Object.prototype.hasOwnProperty.call(moreModules, moduleId)) {
/******/ 				modules[moduleId] = moreModules[moduleId];
/******/ 			}
/******/ 		}
/******/ 		if(parentJsonpFunction) parentJsonpFunction(data);
/******/
/******/ 		while(resolves.length) {
/******/ 			resolves.shift()();
/******/ 		}
/******/
/******/ 		// add entry modules from loaded chunk to deferred list
/******/ 		deferredModules.push.apply(deferredModules, executeModules || []);
/******/
/******/ 		// run deferred modules when all chunks ready
/******/ 		return checkDeferredModules();
/******/ 	};
/******/ 	function checkDeferredModules() {
/******/ 		var result;
/******/ 		for(var i = 0; i < deferredModules.length; i++) {
/******/ 			var deferredModule = deferredModules[i];
/******/ 			var fulfilled = true;
/******/ 			for(var j = 1; j < deferredModule.length; j++) {
/******/ 				var depId = deferredModule[j];
/******/ 				if(installedChunks[depId] !== 0) fulfilled = false;
/******/ 			}
/******/ 			if(fulfilled) {
/******/ 				deferredModules.splice(i--, 1);
/******/ 				result = __webpack_require__(__webpack_require__.s = deferredModule[0]);
/******/ 			}
/******/ 		}
/******/
/******/ 		return result;
/******/ 	}
/******/
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// object to store loaded and loading chunks
/******/ 	// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 	// Promise = chunk loading, 0 = chunk loaded
/******/ 	var installedChunks = {
/******/ 		"main": 0
/******/ 	};
/******/
/******/ 	var deferredModules = [];
/******/
/******/ 	// script path function
/******/ 	function jsonpScriptSrc(chunkId) {
/******/ 		return __webpack_require__.p + "" + ({}[chunkId]||chunkId) + "." + {"0":"eb8e59d0","1":"e395488e","2":"b27dfaa5","3":"3dcbccf7","4":"347c16eb","5":"3a3d419d","6":"426385c0","7":"3b9f11f9","8":"7a950272","9":"11d04469","10":"5a348895","11":"643a432f","12":"e5bbb2f6","13":"0ef3fd30","14":"750dfa1b","15":"c6955a59","16":"434fc59c","17":"30f5f768","18":"d0c4bc25"}[chunkId] + ".chunk.js"
/******/ 	}
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = function requireEnsure(chunkId) {
/******/ 		var promises = [];
/******/
/******/
/******/ 		// JSONP chunk loading for javascript
/******/
/******/ 		var installedChunkData = installedChunks[chunkId];
/******/ 		if(installedChunkData !== 0) { // 0 means "already installed".
/******/
/******/ 			// a Promise means "currently loading".
/******/ 			if(installedChunkData) {
/******/ 				promises.push(installedChunkData[2]);
/******/ 			} else {
/******/ 				// setup Promise in chunk cache
/******/ 				var promise = new Promise(function(resolve, reject) {
/******/ 					installedChunkData = installedChunks[chunkId] = [resolve, reject];
/******/ 				});
/******/ 				promises.push(installedChunkData[2] = promise);
/******/
/******/ 				// start chunk loading
/******/ 				var script = document.createElement('script');
/******/ 				var onScriptComplete;
/******/
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.src = jsonpScriptSrc(chunkId);
/******/
/******/ 				// create error before stack unwound to get useful stacktrace later
/******/ 				var error = new Error();
/******/ 				onScriptComplete = function (event) {
/******/ 					// avoid mem leaks in IE.
/******/ 					script.onerror = script.onload = null;
/******/ 					clearTimeout(timeout);
/******/ 					var chunk = installedChunks[chunkId];
/******/ 					if(chunk !== 0) {
/******/ 						if(chunk) {
/******/ 							var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 							var realSrc = event && event.target && event.target.src;
/******/ 							error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 							error.name = 'ChunkLoadError';
/******/ 							error.type = errorType;
/******/ 							error.request = realSrc;
/******/ 							chunk[1](error);
/******/ 						}
/******/ 						installedChunks[chunkId] = undefined;
/******/ 					}
/******/ 				};
/******/ 				var timeout = setTimeout(function(){
/******/ 					onScriptComplete({ type: 'timeout', target: script });
/******/ 				}, 120000);
/******/ 				script.onerror = script.onload = onScriptComplete;
/******/ 				document.head.appendChild(script);
/******/ 			}
/******/ 		}
/******/ 		return Promise.all(promises);
/******/ 	};
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "/static/js/";
/******/
/******/ 	// on error function for async loading
/******/ 	__webpack_require__.oe = function(err) { console.error(err); throw err; };
/******/
/******/ 	var jsonpArray = window["webpackJsonp"] = window["webpackJsonp"] || [];
/******/ 	var oldJsonpFunction = jsonpArray.push.bind(jsonpArray);
/******/ 	jsonpArray.push = webpackJsonpCallback;
/******/ 	jsonpArray = jsonpArray.slice();
/******/ 	for(var i = 0; i < jsonpArray.length; i++) webpackJsonpCallback(jsonpArray[i]);
/******/ 	var parentJsonpFunction = oldJsonpFunction;
/******/
/******/
/******/ 	// add entry module to deferred list
/******/ 	deferredModules.push(["./frontend/src/index.js","vendors~main"]);
/******/ 	// run deferred modules when ready
/******/ 	return checkDeferredModules();
/******/ })
/************************************************************************/
/******/ ({

/***/ "./frontend/src/components/App.js":
/*!****************************************!*\
  !*** ./frontend/src/components/App.js ***!
  \****************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @material-ui/core/esm/CircularProgress */ "./node_modules/@material-ui/core/esm/CircularProgress/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router-dom/esm/react-router-dom.js");
/* harmony import */ var _Header_NavigationBar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Header/NavigationBar */ "./frontend/src/components/Header/NavigationBar.js");
/* harmony import */ var _Pages___WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Pages/ */ "./frontend/src/components/Pages/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _Routes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Routes */ "./frontend/src/components/Routes.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./store/actions/auth */ "./frontend/src/components/store/actions/auth.js");


function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }



// importe les modules dynamiquements (split de bundel)
var HomePage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.resolve(/*! import() */).then(__webpack_require__.bind(null, /*! ./Pages/HomePage */ "./frontend/src/components/Pages/HomePage.js"));
});
var AgendaPage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1), __webpack_require__.e(2), __webpack_require__.e(6), __webpack_require__.e(3), __webpack_require__.e(5), __webpack_require__.e(9), __webpack_require__.e(12)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Agenda/AgendaPage */ "./frontend/src/components/Ortho_panel/Agenda/AgendaPage.js"));
});
var listePatientPage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(4), __webpack_require__.e(8), __webpack_require__.e(15)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Liste_patient/listePatientPage */ "./frontend/src/components/Ortho_panel/Liste_patient/listePatientPage.js"));
});
var ParametrePage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1), __webpack_require__.e(5), __webpack_require__.e(10), __webpack_require__.e(17)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Parametre/parametre */ "./frontend/src/components/Ortho_panel/Parametre/parametre.js"));
});
var ListeRdvPage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(2), __webpack_require__.e(6), __webpack_require__.e(7), __webpack_require__.e(16)]).then(__webpack_require__.bind(null, /*! ./Patient/ListeRdvPage */ "./frontend/src/components/Patient/ListeRdvPage.js"));
});
var ResetPasswordPage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return __webpack_require__.e(/*! import() */ 18).then(__webpack_require__.bind(null, /*! ./Users/ResetPasswordPage */ "./frontend/src/components/Users/ResetPasswordPage.js"));
});
var ComptePage = Object(react__WEBPACK_IMPORTED_MODULE_1__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(4), __webpack_require__.e(13)]).then(__webpack_require__.bind(null, /*! ./Users/ComptePage */ "./frontend/src/components/Users/ComptePage.js"));
});






var App = /*#__PURE__*/function (_Component) {
  _inherits(App, _Component);

  function App() {
    var _getPrototypeOf2;

    var _temp, _this;

    _classCallCheck(this, App);

    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }

    return _possibleConstructorReturn(_this, (_temp = _this = _possibleConstructorReturn(this, (_getPrototypeOf2 = _getPrototypeOf(App)).call.apply(_getPrototypeOf2, [this].concat(args))), _this.AuthenticateRoute = function (_ref) {
      var Componenent = _ref.component,
          rest = _objectWithoutProperties(_ref, ["component"]);

      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Route"], _extends({}, rest, {
        render: function render(props) {
          return _this.props.isAuthenticated === true ? react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Componenent, props) : react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"], null);
        }
      }));
    }, _this.OrthoRoute = function (_ref2) {
      var Componenent = _ref2.component,
          rest = _objectWithoutProperties(_ref2, ["component"]);

      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Route"], _extends({}, rest, {
        render: function render(props) {
          return _this.props.isAuthenticated && _this.props.is_ortho ? react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Componenent, props) : react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"], null);
        }
      }));
    }, _this.loadingPage = function () {
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "d-flex py-5 justify-content-center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_material_ui_core_esm_CircularProgress__WEBPACK_IMPORTED_MODULE_0__["default"], null), " ");
    }, _temp));
  }

  _createClass(App, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.props.autoLogin();
    }
  }, {
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["BrowserRouter"], null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_Header_NavigationBar__WEBPACK_IMPORTED_MODULE_3__["default"], null), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Suspense"], {
        fallback: react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.loadingPage, null)
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Switch"], null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Route"], {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].home,
        exact: true,
        component: HomePage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.agenda,
        component: AgendaPage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.listePatient,
        component: listePatientPage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.parametre,
        component: ParametrePage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.AuthenticateRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].rendezVous,
        component: ListeRdvPage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(this.AuthenticateRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].compte,
        component: ComptePage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Route"], {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].resetPassword,
        component: ResetPasswordPage
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["Route"], {
        component: _Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"]
      }))));
    }
  }]);

  return App;
}(react__WEBPACK_IMPORTED_MODULE_1__["Component"]);

var mapStateToProps = function mapStateToProps(state) {
  return {
    isAuthenticated: state.authReducer.isAuthenticated,
    is_ortho: state.authReducer.is_ortho
  };
};

var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    autoLogin: function autoLogin() {
      return dispatch(_store_actions_auth__WEBPACK_IMPORTED_MODULE_7__["autoLogin"]());
    }
  };
};

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_5__["connect"])(mapStateToProps, mapDispatchToProps)(App));

/***/ }),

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

/***/ "./frontend/src/components/Header/NavigationBar.js":
/*!*********************************************************!*\
  !*** ./frontend/src/components/Header/NavigationBar.js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _material_ui_core_esm_Drawer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @material-ui/core/esm/Drawer */ "./node_modules/@material-ui/core/esm/Drawer/index.js");
/* harmony import */ var _material_ui_core_esm_MenuList__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @material-ui/core/esm/MenuList */ "./node_modules/@material-ui/core/esm/MenuList/index.js");
/* harmony import */ var _material_ui_core_esm_Divider__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @material-ui/core/esm/Divider */ "./node_modules/@material-ui/core/esm/Divider/index.js");
/* harmony import */ var _material_ui_core_esm_AppBar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @material-ui/core/esm/AppBar */ "./node_modules/@material-ui/core/esm/AppBar/index.js");
/* harmony import */ var _material_ui_core_esm_Toolbar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @material-ui/core/esm/Toolbar */ "./node_modules/@material-ui/core/esm/Toolbar/index.js");
/* harmony import */ var _material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @material-ui/core/esm/Button */ "./node_modules/@material-ui/core/esm/Button/index.js");
/* harmony import */ var _material_ui_core_esm_Typography__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @material-ui/core/esm/Typography */ "./node_modules/@material-ui/core/esm/Typography/index.js");
/* harmony import */ var _material_ui_core_esm_IconButton__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @material-ui/core/esm/IconButton */ "./node_modules/@material-ui/core/esm/IconButton/index.js");
/* harmony import */ var _material_ui_core_esm_CssBaseline__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @material-ui/core/esm/CssBaseline */ "./node_modules/@material-ui/core/esm/CssBaseline/index.js");
/* harmony import */ var _material_ui_core_esm_Badge__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @material-ui/core/esm/Badge */ "./node_modules/@material-ui/core/esm/Badge/index.js");
/* harmony import */ var _material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @material-ui/core/esm/MenuItem */ "./node_modules/@material-ui/core/esm/MenuItem/index.js");
/* harmony import */ var _material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @material-ui/core/esm/ListItemIcon */ "./node_modules/@material-ui/core/esm/ListItemIcon/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router-dom/esm/react-router-dom.js");
/* harmony import */ var _Routes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../Routes */ "./frontend/src/components/Routes.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../store/actions/auth */ "./frontend/src/components/store/actions/auth.js");
/* harmony import */ var _store_actions_alerte__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../store/actions/alerte */ "./frontend/src/components/store/actions/alerte.js");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! clsx */ "./node_modules/clsx/dist/clsx.m.js");
/* harmony import */ var _material_ui_core_styles__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @material-ui/core/styles */ "./node_modules/@material-ui/core/esm/styles/index.js");
/* harmony import */ var _material_ui_icons_Home__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @material-ui/icons/Home */ "./node_modules/@material-ui/icons/Home.js");
/* harmony import */ var _material_ui_icons_Home__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_Home__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var _material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @material-ui/icons/DateRange */ "./node_modules/@material-ui/icons/DateRange.js");
/* harmony import */ var _material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var _material_ui_icons_AccountCircle__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @material-ui/icons/AccountCircle */ "./node_modules/@material-ui/icons/AccountCircle.js");
/* harmony import */ var _material_ui_icons_AccountCircle__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_AccountCircle__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var _material_ui_icons_People__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @material-ui/icons/People */ "./node_modules/@material-ui/icons/People.js");
/* harmony import */ var _material_ui_icons_People__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_People__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var _material_ui_icons_Settings__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @material-ui/icons/Settings */ "./node_modules/@material-ui/icons/Settings.js");
/* harmony import */ var _material_ui_icons_Settings__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_Settings__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var _material_ui_icons_Menu__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @material-ui/icons/Menu */ "./node_modules/@material-ui/icons/Menu.js");
/* harmony import */ var _material_ui_icons_Menu__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_Menu__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _material_ui_icons_ChevronLeft__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @material-ui/icons/ChevronLeft */ "./node_modules/@material-ui/icons/ChevronLeft.js");
/* harmony import */ var _material_ui_icons_ChevronLeft__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_ChevronLeft__WEBPACK_IMPORTED_MODULE_26__);
/* harmony import */ var _material_ui_icons_ChevronRight__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @material-ui/icons/ChevronRight */ "./node_modules/@material-ui/icons/ChevronRight.js");
/* harmony import */ var _material_ui_icons_ChevronRight__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(_material_ui_icons_ChevronRight__WEBPACK_IMPORTED_MODULE_27__);













function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }





var ConnectModal = Object(react__WEBPACK_IMPORTED_MODULE_12__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1), __webpack_require__.e(2), __webpack_require__.e(3), __webpack_require__.e(11), __webpack_require__.e(14)]).then(__webpack_require__.bind(null, /*! ../Users/ConnectModal */ "./frontend/src/components/Users/ConnectModal.js"));
});












var drawerWidth = 240;

var styles = function styles(theme) {
  return {
    root: {
      display: 'flex'
    },
    appBar: {
      transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen
      }),
      zIndex: "1000",
      backgroundColor: "#FF7F50"
    },
    appBarShift: {
      width: "calc(100% - ".concat(drawerWidth, "px)"),
      marginLeft: drawerWidth,
      transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      })
    },
    button: {
      backgroundColor: "#FF2F2F",
      '&:hover': {
        backgroundColor: "#FF8181"
      }
    },
    menuButton: {
      marginRight: theme.spacing(2)
    },
    hide: {
      display: 'none'
    },
    drawer: {
      width: drawerWidth,
      flexShrink: 0
    },
    drawerPaper: {
      width: drawerWidth,
      backgroundColor: "#984141",
      color: "white"
    },
    drawerHeader: _objectSpread({
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(0, 1)
    }, theme.mixins.toolbar, {
      justifyContent: 'flex-end'
    }),
    content: {
      flexGrow: 1,
      padding: theme.spacing(3),
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen
      }),
      marginLeft: -drawerWidth
    },
    contentShift: {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      }),
      marginLeft: 0
    },
    menuItem: {
      padding: theme.spacing(2),
      "&:hover": {
        color: "#540606"
      }
    }
  };
};

var NavigationBar = /*#__PURE__*/function (_Component) {
  _inherits(NavigationBar, _Component);

  function NavigationBar() {
    var _this;

    _classCallCheck(this, NavigationBar);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(NavigationBar).call(this));

    _this.handleDrawerOpen = function () {
      _this.setState({
        open: true
      });
    };

    _this.handleDrawerClose = function () {
      _this.setState({
        open: false
      });
    };

    _this.handleDeconnexion = function () {
      _this.props.logout();

      _this.props.history.push(_Routes__WEBPACK_IMPORTED_MODULE_15__["default"].home);
    };

    _this.Patient_menu = function (props) {
      var pathname = props.pathname;
      var classes = _this.props.classes;
      return react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: _this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].rendezVous,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].rendezVous === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21___default.a, null)), "Prendre rendez-vous");
    };

    _this.Ortho_menu = function (props) {
      var pathname = props.pathname;
      var classes = _this.props.classes;
      return react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: _this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.agenda,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.agenda === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, _this.props.new_rdv > 0 ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Badge__WEBPACK_IMPORTED_MODULE_9__["default"], {
        badgeContent: _this.props.new_rdv,
        color: "primary"
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21___default.a, null)) : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_DateRange__WEBPACK_IMPORTED_MODULE_21___default.a, null)), "Agenda"), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: _this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.listePatient,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.listePatient === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, _this.props.new_patient > 0 ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Badge__WEBPACK_IMPORTED_MODULE_9__["default"], {
        badgeContent: _this.props.new_patient,
        color: "secondary"
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_People__WEBPACK_IMPORTED_MODULE_23___default.a, null)) : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_People__WEBPACK_IMPORTED_MODULE_23___default.a, null)), "Liste des patients"), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: _this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.parametre,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].Ortho_panel.parametre === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_Settings__WEBPACK_IMPORTED_MODULE_24___default.a, null)), "Param\xE8tres"));
    };

    _this.state = {
      open: false
    };
    return _this;
  }
  /**
   * Permet la fermeture du menu drawer
   */


  _createClass(NavigationBar, [{
    key: "componentDidUpdate",

    /**
     * Demande au serveur si des patients sont non activé lors de la connexion 
     * @param {object} prevProps 
     */
    value: function componentDidUpdate(prevProps) {
      if (this.props.is_ortho != prevProps.is_ortho) {
        this.props.alert_nonActive_patient();
        this.props.alert_nonConfirme_rdv();
      }
    }
    /**
     * Demande au serveur si des patients sont non activé lors du rafraichissement de page
     */

  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.props.alert_nonActive_patient();
      this.props.alert_nonConfirme_rdv();
    }
    /**
     * Menu affiché spécifique pour les patients 
     */

  }, {
    key: "render",
    value: function render() {
      var _this$props = this.props,
          classes = _this$props.classes,
          pathname = _this$props.location.pathname,
          theme = _this$props.theme;
      var open = this.state.open;
      return react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", {
        className: classes.root
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_CssBaseline__WEBPACK_IMPORTED_MODULE_8__["default"], null), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_AppBar__WEBPACK_IMPORTED_MODULE_3__["default"], {
        position: "fixed",
        className: Object(clsx__WEBPACK_IMPORTED_MODULE_18__["default"])(classes.appBar, _defineProperty({}, classes.appBarShift, open))
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Toolbar__WEBPACK_IMPORTED_MODULE_4__["default"], null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_IconButton__WEBPACK_IMPORTED_MODULE_7__["default"], {
        color: "inherit",
        "aria-label": "open drawer",
        onClick: this.handleDrawerOpen,
        edge: "start",
        className: Object(clsx__WEBPACK_IMPORTED_MODULE_18__["default"])(classes.menuButton, open && classes.hide)
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_Menu__WEBPACK_IMPORTED_MODULE_25___default.a, null)), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Typography__WEBPACK_IMPORTED_MODULE_6__["default"], {
        className: "mr-3",
        variant: "h6",
        noWrap: true
      }, "Orthoresa"), this.props.isAuthenticated ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Button__WEBPACK_IMPORTED_MODULE_5__["default"], {
        variant: "contained",
        className: classes.button,
        onClick: this.handleDeconnexion
      }, " D\xE9connexion") : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_12__["Suspense"], {
        fallback: react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", null, "Chargement...")
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(ConnectModal, null)))), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Drawer__WEBPACK_IMPORTED_MODULE_0__["default"], {
        className: classes.drawer,
        anchor: "left",
        open: open,
        onClose: this.handleDrawerClose,
        classes: {
          paper: classes.drawerPaper
        }
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", {
        className: classes.drawerHeader
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_IconButton__WEBPACK_IMPORTED_MODULE_7__["default"], {
        onClick: this.handleDrawerClose
      }, theme.direction === 'ltr' ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_ChevronLeft__WEBPACK_IMPORTED_MODULE_26___default.a, null) : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_ChevronRight__WEBPACK_IMPORTED_MODULE_27___default.a, null))), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuList__WEBPACK_IMPORTED_MODULE_1__["default"], null, !this.props.isAuthenticated ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].home,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].home === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_Home__WEBPACK_IMPORTED_MODULE_20___default.a, null)), "Accueil") : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Divider__WEBPACK_IMPORTED_MODULE_2__["default"], null), this.props.is_ortho ? react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(this.Ortho_menu, {
        pathname: pathname
      }) : react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(this.Patient_menu, {
        pathname: pathname
      }), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_Divider__WEBPACK_IMPORTED_MODULE_2__["default"], null), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_MenuItem__WEBPACK_IMPORTED_MODULE_10__["default"], {
        className: classes.menuItem,
        onClick: this.handleDrawerClose,
        component: react_router_dom__WEBPACK_IMPORTED_MODULE_14__["Link"],
        to: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].compte,
        selected: _Routes__WEBPACK_IMPORTED_MODULE_15__["default"].compte === pathname
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_core_esm_ListItemIcon__WEBPACK_IMPORTED_MODULE_11__["default"], null, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement(_material_ui_icons_AccountCircle__WEBPACK_IMPORTED_MODULE_22___default.a, null)), "Compte")))), react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("main", {
        className: Object(clsx__WEBPACK_IMPORTED_MODULE_18__["default"])(classes.content, _defineProperty({}, classes.contentShift, open))
      }, react__WEBPACK_IMPORTED_MODULE_12___default.a.createElement("div", {
        className: classes.drawerHeader
      })));
    }
  }]);

  return NavigationBar;
}(react__WEBPACK_IMPORTED_MODULE_12__["Component"]);

var mapStateToProps = function mapStateToProps(state) {
  return {
    isAuthenticated: state.authReducer.isAuthenticated,
    is_ortho: state.authReducer.is_ortho,
    new_patient: state.alerteReducer.new_patient,
    new_rdv: state.alerteReducer.new_rdv
  };
};

var mapDispatchToProps = function mapDispatchToProps(dispatch) {
  return {
    logout: function logout() {
      return dispatch(_store_actions_auth__WEBPACK_IMPORTED_MODULE_16__["logout"]());
    },
    alert_nonActive_patient: function alert_nonActive_patient() {
      return dispatch(_store_actions_alerte__WEBPACK_IMPORTED_MODULE_17__["alert_nonActive_patient"]());
    },
    alert_nonConfirme_rdv: function alert_nonConfirme_rdv() {
      return dispatch(_store_actions_alerte__WEBPACK_IMPORTED_MODULE_17__["alert_nonConfirme_rdv"]());
    }
  };
}; // withRouter pour l'history


/* harmony default export */ __webpack_exports__["default"] = (Object(react_router_dom__WEBPACK_IMPORTED_MODULE_14__["withRouter"])(Object(react_redux__WEBPACK_IMPORTED_MODULE_13__["connect"])(mapStateToProps, mapDispatchToProps)(Object(_material_ui_core_styles__WEBPACK_IMPORTED_MODULE_19__["withStyles"])(styles, {
  withTheme: true
})(NavigationBar))));

/***/ }),

/***/ "./frontend/src/components/Pages/HomePage.js":
/*!***************************************************!*\
  !*** ./frontend/src/components/Pages/HomePage.js ***!
  \***************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _img_banniere_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../img/banniere.jpg */ "./frontend/src/img/banniere.jpg");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





var HomePage = /*#__PURE__*/function (_Component) {
  _inherits(HomePage, _Component);

  function HomePage() {
    _classCallCheck(this, HomePage);

    return _possibleConstructorReturn(this, _getPrototypeOf(HomePage).apply(this, arguments));
  }

  _createClass(HomePage, [{
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Container"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Row"], {
        className: "justify-content-md-center"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_1__["Col"], {
        className: "mt-2",
        md: "6"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, "Bienvenue sur Orthoresa ! Plateforme en ligne pour prendre rendez-vous avec votre orthophoniste. Connectez-vous pour prendre rendez-vous !"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("img", {
        src: _img_banniere_jpg__WEBPACK_IMPORTED_MODULE_2__["default"]
      }))));
    }
  }]);

  return HomePage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (HomePage);

/***/ }),

/***/ "./frontend/src/components/Pages/NotFoundPage.js":
/*!*******************************************************!*\
  !*** ./frontend/src/components/Pages/NotFoundPage.js ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router-dom/esm/react-router-dom.js");
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }




var NotFoundPage = /*#__PURE__*/function (_Component) {
  _inherits(NotFoundPage, _Component);

  function NotFoundPage() {
    _classCallCheck(this, NotFoundPage);

    return _possibleConstructorReturn(this, _getPrototypeOf(NotFoundPage).apply(this, arguments));
  }

  _createClass(NotFoundPage, [{
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, "Page non trouv\xE9 "));
    }
  }]);

  return NotFoundPage;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/* harmony default export */ __webpack_exports__["default"] = (NotFoundPage);

/***/ }),

/***/ "./frontend/src/components/Pages/index.js":
/*!************************************************!*\
  !*** ./frontend/src/components/Pages/index.js ***!
  \************************************************/
/*! exports provided: HomePage, NotFoundPage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HomePage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./HomePage */ "./frontend/src/components/Pages/HomePage.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "HomePage", function() { return _HomePage__WEBPACK_IMPORTED_MODULE_0__["default"]; });

/* harmony import */ var _NotFoundPage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./NotFoundPage */ "./frontend/src/components/Pages/NotFoundPage.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "NotFoundPage", function() { return _NotFoundPage__WEBPACK_IMPORTED_MODULE_1__["default"]; });




/***/ }),

/***/ "./frontend/src/components/Routes.js":
/*!*******************************************!*\
  !*** ./frontend/src/components/Routes.js ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
var Ortho_panel = {
  listePatient: "/panel/listePatient",
  agenda: "/panel/agenda",
  parametre: "/panel/parametre"
};
var routes = {
  Ortho_panel: Ortho_panel,
  home: "/",
  rendezVous: "/Rendez_vous",
  compte: "/user/compte/",
  resetPassword: "/user/reset_password/:uid/:token"
};
/* harmony default export */ __webpack_exports__["default"] = (routes);

/***/ }),

/***/ "./frontend/src/components/store/actions/actionTypes.js":
/*!**************************************************************!*\
  !*** ./frontend/src/components/store/actions/actionTypes.js ***!
  \**************************************************************/
/*! exports provided: AUTH_START, AUTH_SUCCESS, AUTH_FAIL, AUTH_LOGOUT, NB_NEW_PATIENT, NB_NEW_RDV */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_START", function() { return AUTH_START; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_SUCCESS", function() { return AUTH_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_FAIL", function() { return AUTH_FAIL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_LOGOUT", function() { return AUTH_LOGOUT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NB_NEW_PATIENT", function() { return NB_NEW_PATIENT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NB_NEW_RDV", function() { return NB_NEW_RDV; });
var AUTH_START = 'AUTH_START';
var AUTH_SUCCESS = 'AUTH_SUCCESS';
var AUTH_FAIL = 'AUTH_FAIL';
var AUTH_LOGOUT = 'AUTH_LOGOUT';
var NB_NEW_PATIENT = "NB_NEW_PATIENT";
var NB_NEW_RDV = "NB_NEW_RDV";

/***/ }),

/***/ "./frontend/src/components/store/actions/alerte.js":
/*!*********************************************************!*\
  !*** ./frontend/src/components/store/actions/alerte.js ***!
  \*********************************************************/
/*! exports provided: alert_newPatient, alert_newRdv, alert_nonActive_patient, alert_nonConfirme_rdv, nonActive_patient_diminish */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "alert_newPatient", function() { return alert_newPatient; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "alert_newRdv", function() { return alert_newRdv; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "alert_nonActive_patient", function() { return alert_nonActive_patient; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "alert_nonConfirme_rdv", function() { return alert_nonConfirme_rdv; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "nonActive_patient_diminish", function() { return nonActive_patient_diminish; });
/* harmony import */ var _actionTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./actionTypes */ "./frontend/src/components/store/actions/actionTypes.js");
/* harmony import */ var _Axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Axios */ "./frontend/src/components/Axios.js");


/**
 * Action d'alert d'un nouveau patient non active, indique le nombre de patient
 * non activé
 * @param {int} nonActive_patient: nombre de patient non activé de l'orthophoniste
 * connecté
 */

var alert_newPatient = function alert_newPatient(nonActive_patient) {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["NB_NEW_PATIENT"],
    new_patient: nonActive_patient
  };
};
/**
 * Alerte en cas de rendez-vous non confirmé: indique le nombre de rendez-vous non confirmé
 * @param {int} rdv_nonConfirme: nombre de rendez-vous non confirmé de l'orthphoniste
 * connecté
 */

var alert_newRdv = function alert_newRdv(rdv_nonConfirme) {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["NB_NEW_RDV"],
    new_rdv: rdv_nonConfirme
  };
};
/**
 * Fetch le serveur pour compter le nombre de patient non active
 * Vérifie également que l'utilisateur est bien orthophoniste
 */

var alert_nonActive_patient = function alert_nonActive_patient() {
  return function (dispatch, getState) {
    var is_ortho = getState().authReducer.is_ortho;
    if (!is_ortho) return;
    _Axios__WEBPACK_IMPORTED_MODULE_1__["default"].get("/ortho/patient/alert_nonActive/").then(function (response) {
      var nonActive_patient = response.data.nonActive_patient;
      dispatch(alert_newPatient(nonActive_patient));
    });
  };
};
/**
 * Fetch le serveur pour compter le nombre de rendez-vous non confirmé dans le futur
 * Vérifie également que l'utilisateur est bien orthophoniste
 */

var alert_nonConfirme_rdv = function alert_nonConfirme_rdv() {
  return function (dispatch, getState) {
    var is_ortho = getState().authReducer.is_ortho;
    if (!is_ortho) return;
    _Axios__WEBPACK_IMPORTED_MODULE_1__["default"].get("/ortho/rendez_vous/alert_nonConfirme/").then(function (response) {
      var rdv_nonConfirme = response.data.rdv_nonConfirme;
      dispatch(alert_newRdv(rdv_nonConfirme));
    })["catch"](function (error) {
      console.log(error);
    });
  };
};
/**
 * Diminue de 1 le nombre de non active patient, car un patient a été activé ou refusé.
 * Celà évite de refaire un fetch au serveur
 */

var nonActive_patient_diminish = function nonActive_patient_diminish() {
  return function (dispatch, getState) {
    var new_patient = getState().alerteReducer.new_patient;
    dispatch(alert_newPatient(new_patient - 1));
  };
};

/***/ }),

/***/ "./frontend/src/components/store/actions/auth.js":
/*!*******************************************************!*\
  !*** ./frontend/src/components/store/actions/auth.js ***!
  \*******************************************************/
/*! exports provided: authStart, authSuccess, authFail, authLogout, logout, authLogin, autoLogin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "authStart", function() { return authStart; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "authSuccess", function() { return authSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "authFail", function() { return authFail; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "authLogout", function() { return authLogout; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "logout", function() { return logout; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "authLogin", function() { return authLogin; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "autoLogin", function() { return autoLogin; });
/* harmony import */ var _actionTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./actionTypes */ "./frontend/src/components/store/actions/actionTypes.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _tokenStorage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../tokenStorage */ "./frontend/src/components/store/tokenStorage.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! secure-ls */ "./node_modules/secure-ls/dist/secure-ls.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(secure_ls__WEBPACK_IMPORTED_MODULE_3__);




var authStart = function authStart() {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_START"]
  };
};
var authSuccess = function authSuccess(is_ortho) {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_SUCCESS"],
    is_ortho: is_ortho
  };
};
var authFail = function authFail(error) {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_FAIL"],
    error: error
  };
};
var authLogout = function authLogout() {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_LOGOUT"]
  };
};
/**
 * Action de déconnection, retire du store le token et l'expirationDate
 */

var logout = function logout() {
  return function (dispatch) {
    localStorage.clear();
    dispatch(authLogout());
  };
};
/**
 * Connecte l'utilisateur au serveur et lui affecte un token
 * @param {*} email: email de l'utilisateur
 * @param {*} password: mot de passe de l'utilisateur
 */

var authLogin = function authLogin(email, password) {
  return function (dispatch) {
    return new Promise(function (resolve, reject) {
      dispatch(authStart());
      axios__WEBPACK_IMPORTED_MODULE_1___default.a.post('/auth/jwt/create/', {
        email: email,
        password: password
      }).then(function (response) {
        var ls = new secure_ls__WEBPACK_IMPORTED_MODULE_3___default.a();
        _tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].storeToken(response.data.access);
        _tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].storeRefreshToken(response.data.refresh);
        ls.set("role", response.data.is_ortho ? "orthophoniste" : "patient");
        dispatch(authSuccess(response.data.is_ortho));
        resolve(response);
      })["catch"](function (error) {
        reject(error);
        dispatch(authFail(error));
      });
    });
  };
};
var autoLogin = function autoLogin() {
  return function (dispatch) {
    axios__WEBPACK_IMPORTED_MODULE_1___default.a.post('/auth/jwt/verify/', {
      token: _tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].getRefreshToken()
    })["catch"](function (error) {
      dispatch(logout());
    });
  };
};

/***/ }),

/***/ "./frontend/src/components/store/reducers/alerte.js":
/*!**********************************************************!*\
  !*** ./frontend/src/components/store/reducers/alerte.js ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../actions/actionTypes */ "./frontend/src/components/store/actions/actionTypes.js");
/* harmony import */ var _utility__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utility */ "./frontend/src/components/store/utility.js");


var initialState = {};
/**
 * Met à jour le nombre de nouveau patient
 * @param {object} state 
 * @param {object} action 
 */

var nb_newPatient = function nb_newPatient(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    new_patient: action.new_patient
  });
};
/**
 * Met à jour le nombre de nouveau rendez-vous 
 * @param {object} state 
 * @param {object} action 
 */


var nb_newRdv = function nb_newRdv(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    new_rdv: action.new_rdv
  });
};
/**
 * Met à jour le nombre de nouveau rendez-vous et de nouveau patient
 * @param {*} state: Etat du store
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store 
 */


var alerteReducer = function alerteReducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : initialState;
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["NB_NEW_PATIENT"]:
      return nb_newPatient(state, action);

    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["NB_NEW_RDV"]:
      return nb_newRdv(state, action);

    default:
      return state;
  }
};

/* harmony default export */ __webpack_exports__["default"] = (alerteReducer);

/***/ }),

/***/ "./frontend/src/components/store/reducers/auth.js":
/*!********************************************************!*\
  !*** ./frontend/src/components/store/reducers/auth.js ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../actions/actionTypes */ "./frontend/src/components/store/actions/actionTypes.js");
/* harmony import */ var _utility__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utility */ "./frontend/src/components/store/utility.js");
/* harmony import */ var _tokenStorage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../tokenStorage */ "./frontend/src/components/store/tokenStorage.js");



var initialState = {
  isAuthenticated: _tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].isAuthenticated(),
  is_ortho: _tokenStorage__WEBPACK_IMPORTED_MODULE_2__["default"].is_ortho(),
  error: null,
  loading: false
};

var authStart = function authStart(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false,
    is_ortho: false,
    error: null,
    loading: true
  });
};

var authSuccess = function authSuccess(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: true,
    is_ortho: action.is_ortho,
    error: null,
    loading: false
  });
};

var authFail = function authFail(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false,
    is_ortho: false,
    error: action.error,
    loading: false
  });
};

var authLogout = function authLogout(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false,
    is_ortho: false
  });
};
/**
 * Met à jour le store en fonction de l'action dispatch
 * @param {*} state: Etat du store (token, error, loading) 
 * @param {*} action: action envoyé au reducer, celà permet de mettre à jour le store 
 */


var authReducer = function authReducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : initialState;
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_START"]:
      return authStart(state, action);

    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_SUCCESS"]:
      return authSuccess(state, action);

    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_FAIL"]:
      return authFail(state, action);

    case _actions_actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_LOGOUT"]:
      return authLogout(state, action);

    default:
      return state;
  }
};

/* harmony default export */ __webpack_exports__["default"] = (authReducer);

/***/ }),

/***/ "./frontend/src/components/store/store.js":
/*!************************************************!*\
  !*** ./frontend/src/components/store/store.js ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _reducers_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reducers/auth */ "./frontend/src/components/store/reducers/auth.js");
/* harmony import */ var _reducers_alerte__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reducers/alerte */ "./frontend/src/components/store/reducers/alerte.js");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/redux.js");
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! redux-thunk */ "./node_modules/redux-thunk/es/index.js");




var composeEnhances = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || redux__WEBPACK_IMPORTED_MODULE_2__["compose"];
var rootReducer = Object(redux__WEBPACK_IMPORTED_MODULE_2__["combineReducers"])({
  authReducer: _reducers_auth__WEBPACK_IMPORTED_MODULE_0__["default"],
  alerteReducer: _reducers_alerte__WEBPACK_IMPORTED_MODULE_1__["default"]
});
var store = Object(redux__WEBPACK_IMPORTED_MODULE_2__["createStore"])(rootReducer, composeEnhances(Object(redux__WEBPACK_IMPORTED_MODULE_2__["applyMiddleware"])(redux_thunk__WEBPACK_IMPORTED_MODULE_3__["default"])));
/* harmony default export */ __webpack_exports__["default"] = (store);

/***/ }),

/***/ "./frontend/src/components/store/tokenStorage.js":
/*!*******************************************************!*\
  !*** ./frontend/src/components/store/tokenStorage.js ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return TokenStorage; });
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! secure-ls */ "./node_modules/secure-ls/dist/secure-ls.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(secure_ls__WEBPACK_IMPORTED_MODULE_0__);
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }



var TokenStorage = /*#__PURE__*/function () {
  function TokenStorage() {
    _classCallCheck(this, TokenStorage);
  }

  _createClass(TokenStorage, null, [{
    key: "isAuthenticated",
    value: function isAuthenticated() {
      return this.getToken() !== null;
    }
  }, {
    key: "is_ortho",
    value: function is_ortho() {
      var ls = new secure_ls__WEBPACK_IMPORTED_MODULE_0___default.a();
      return ls.get("role") === "orthophoniste";
    }
  }, {
    key: "storeToken",
    value: function storeToken(token) {
      localStorage.setItem(TokenStorage.LOCAL_STORAGE_TOKEN, token);
    }
  }, {
    key: "storeRefreshToken",
    value: function storeRefreshToken(refreshToken) {
      localStorage.setItem(TokenStorage.LOCAL_STORAGE_REFRESH_TOKEN, refreshToken);
    }
  }, {
    key: "clear",
    value: function clear() {
      localStorage.removeItem(TokenStorage.LOCAL_STORAGE_TOKEN);
      localStorage.removeItem(TokenStorage.LOCAL_STORAGE_REFRESH_TOKEN);
    }
  }, {
    key: "getRefreshToken",
    value: function getRefreshToken() {
      return localStorage.getItem(TokenStorage.LOCAL_STORAGE_REFRESH_TOKEN);
    }
  }, {
    key: "getToken",
    value: function getToken() {
      return localStorage.getItem(TokenStorage.LOCAL_STORAGE_TOKEN);
    }
  }]);

  return TokenStorage;
}();

TokenStorage.LOCAL_STORAGE_TOKEN = 'token';
TokenStorage.LOCAL_STORAGE_REFRESH_TOKEN = 'refresh_token';


/***/ }),

/***/ "./frontend/src/components/store/utility.js":
/*!**************************************************!*\
  !*** ./frontend/src/components/store/utility.js ***!
  \**************************************************/
/*! exports provided: updateObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateObject", function() { return updateObject; });
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

/**
 * Met à jour un objet 
 * @param {*} oldObject: objet à mettre à jour
 * @param {*} updatedProperties: prorpiéte de l'objet à changer
 */
var updateObject = function updateObject(oldObject, updatedProperties) {
  return _objectSpread({}, oldObject, {}, updatedProperties);
};

/***/ }),

/***/ "./frontend/src/css/base.css":
/*!***********************************!*\
  !*** ./frontend/src/css/base.css ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../node_modules/css-loader/dist/cjs.js!./base.css */ "./node_modules/css-loader/dist/cjs.js!./frontend/src/css/base.css");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);

var exported = content.locals ? content.locals : {};



module.exports = exported;

/***/ }),

/***/ "./frontend/src/img/banniere.jpg":
/*!***************************************!*\
  !*** ./frontend/src/img/banniere.jpg ***!
  \***************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (__webpack_require__.p + "173a70d6b43666cf45c5e916cb2820c9.jpg");

/***/ }),

/***/ "./frontend/src/index.js":
/*!*******************************!*\
  !*** ./frontend/src/index.js ***!
  \*******************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_App__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/App */ "./frontend/src/components/App.js");
/* harmony import */ var bootstrap_dist_css_bootstrap_min_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! bootstrap/dist/css/bootstrap.min.css */ "./node_modules/bootstrap/dist/css/bootstrap.min.css");
/* harmony import */ var bootstrap_dist_css_bootstrap_min_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(bootstrap_dist_css_bootstrap_min_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _css_base_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./css/base.css */ "./frontend/src/css/base.css");
/* harmony import */ var _css_base_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_css_base_css__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_store_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/store/store */ "./frontend/src/components/store/store.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");







react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render(react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_redux__WEBPACK_IMPORTED_MODULE_6__["Provider"], {
  store: _components_store_store__WEBPACK_IMPORTED_MODULE_5__["default"]
}, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_App__WEBPACK_IMPORTED_MODULE_2__["default"], null)), document.getElementById('app'));

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js!./frontend/src/css/base.css":
/*!*************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./frontend/src/css/base.css ***!
  \*************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// Imports
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
exports = ___CSS_LOADER_API_IMPORT___(false);
// Module
exports.push([module.i, "@media only screen and (max-width: 767px) {\n    .btn-group {\n      display: block;\n    }\n    \n    .btn-group .btn {\n      display: block;\n      float: none;\n      width: 100%;\n    }\n  }\n\n\n.cursor-pointer{\n    cursor: pointer;\n}\n\n.small-text {\n  font-size: small;\n}\n\nbody {\n  background-color: #F5F5DC\n}\n\n.bg-dark-gray{\n  background-color: rgba(31, 31, 31, 0.671);\n}\n\n.bg-light-gray{\n  background-color: rgba(77, 77, 77, 0.671);\n}\n\n\n", ""]);
// Exports
module.exports = exports;


/***/ })

/******/ });
//# sourceMappingURL=main.f0e0885e.js.map