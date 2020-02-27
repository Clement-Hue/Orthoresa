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
/******/ 		return __webpack_require__.p + "" + ({}[chunkId]||chunkId) + "." + {"0":"e8cd776d","1":"6c2a27f7","2":"0f04290f","3":"4eb5d71b","4":"6e271593","6":"5307961e","7":"75b50a5b","8":"84725405","9":"f4013c68"}[chunkId] + ".chunk.js"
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
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router-dom/esm/react-router-dom.js");
/* harmony import */ var react_bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-bootstrap */ "./node_modules/react-bootstrap/esm/index.js");
/* harmony import */ var _Header_Header__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Header/Header */ "./frontend/src/components/Header/Header.js");
/* harmony import */ var _Pages___WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Pages/ */ "./frontend/src/components/Pages/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _Routes__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Routes */ "./frontend/src/components/Routes.js");
/* harmony import */ var _store_actions_auth__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./store/actions/auth */ "./frontend/src/components/store/actions/auth.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! secure-ls */ "./node_modules/secure-ls/dist/secure-ls.js");
/* harmony import */ var secure_ls__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(secure_ls__WEBPACK_IMPORTED_MODULE_8__);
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

var HomePage = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return Promise.resolve(/*! import() */).then(__webpack_require__.bind(null, /*! ./Pages/HomePage */ "./frontend/src/components/Pages/HomePage.js"));
});
var AgendaPage = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(1), __webpack_require__.e(3), __webpack_require__.e(4)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Agenda/AgendaPage */ "./frontend/src/components/Ortho_panel/Agenda/AgendaPage.js"));
});
var listePatientPage = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(6)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Liste_patient/listePatientPage */ "./frontend/src/components/Ortho_panel/Liste_patient/listePatientPage.js"));
});
var ParametrePage = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(8)]).then(__webpack_require__.bind(null, /*! ./Ortho_panel/Parametre/parametre */ "./frontend/src/components/Ortho_panel/Parametre/parametre.js"));
});
var Calendrier = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(1), __webpack_require__.e(2), __webpack_require__.e(7)]).then(__webpack_require__.bind(null, /*! ./Calendrier/Calendrier */ "./frontend/src/components/Calendrier/Calendrier.js"));
});
var ResetPasswordPage = Object(react__WEBPACK_IMPORTED_MODULE_0__["lazy"])(function () {
  return __webpack_require__.e(/*! import() */ 9).then(__webpack_require__.bind(null, /*! ./Users/ResetPasswordPage */ "./frontend/src/components/Users/ResetPasswordPage.js"));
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

      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Route"], _extends({}, rest, {
        render: function render(props) {
          return _this.props.isAuthenticated === true ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Componenent, props) : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"], null);
        }
      }));
    }, _this.OrthoRoute = function (_ref2) {
      var Componenent = _ref2.component,
          rest = _objectWithoutProperties(_ref2, ["component"]);

      var ls = new secure_ls__WEBPACK_IMPORTED_MODULE_8___default.a();
      var is_ortho = ls.get("role") === "orthophoniste";
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Route"], _extends({}, rest, {
        render: function render(props) {
          return _this.props.isAuthenticated === true && is_ortho ? react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Componenent, props) : react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"], null);
        }
      }));
    }, _this.loadingPage = function () {
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "d-flex py-5 justify-content-center"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_bootstrap__WEBPACK_IMPORTED_MODULE_2__["Spinner"], {
        animation: "border"
      }), " ");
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
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["BrowserRouter"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_Header_Header__WEBPACK_IMPORTED_MODULE_3__["default"], null), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Suspense"], {
        fallback: react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.loadingPage, null)
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Switch"], null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Route"], {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].home,
        exact: true,
        component: HomePage
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.agenda,
        component: AgendaPage
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.listePatient,
        component: listePatientPage
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.OrthoRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].Ortho_panel.parametre,
        component: ParametrePage
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(this.AuthenticateRoute, {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].rendezVous,
        component: Calendrier
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Route"], {
        path: _Routes__WEBPACK_IMPORTED_MODULE_6__["default"].resetPassword,
        component: ResetPasswordPage
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Route"], {
        component: _Pages___WEBPACK_IMPORTED_MODULE_4__["NotFoundPage"]
      }))));
    }
  }]);

  return App;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

var mapStateToProps = function mapStateToProps(state) {
  return {
    isAuthenticated: state.isAuthenticated,
    is_ortho: state.is_ortho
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
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("img", {
        src: _img_banniere_jpg__WEBPACK_IMPORTED_MODULE_2__["default"]
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, "Bienvenue sur Orthoresa !"))));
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
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, "Page non trouv\xE9 ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("br", null), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__["Link"], {
        to: "/"
      }, " Retour \xE0 l'accueil ")));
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
  resetPassword: "/user/reset_password/:uid/:token"
};
/* harmony default export */ __webpack_exports__["default"] = (routes);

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

/***/ }),

/***/ "./frontend/src/components/store/actions/actionTypes.js":
/*!**************************************************************!*\
  !*** ./frontend/src/components/store/actions/actionTypes.js ***!
  \**************************************************************/
/*! exports provided: AUTH_START, AUTH_SUCCESS, AUTH_FAIL, AUTH_LOGOUT */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_START", function() { return AUTH_START; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_SUCCESS", function() { return AUTH_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_FAIL", function() { return AUTH_FAIL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AUTH_LOGOUT", function() { return AUTH_LOGOUT; });
var AUTH_START = 'AUTH_START';
var AUTH_SUCCESS = 'AUTH_SUCCESS';
var AUTH_FAIL = 'AUTH_FAIL';
var AUTH_LOGOUT = 'AUTH_LOGOUT';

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
var authSuccess = function authSuccess() {
  return {
    type: _actionTypes__WEBPACK_IMPORTED_MODULE_0__["AUTH_SUCCESS"]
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
        dispatch(authSuccess());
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
  error: null,
  loading: false
};

var authStart = function authStart(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false,
    error: null,
    loading: true
  });
};

var authSuccess = function authSuccess(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: true,
    error: null,
    loading: false
  });
};

var authFail = function authFail(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false,
    error: action.error,
    loading: false
  });
};

var authLogout = function authLogout(state, action) {
  return Object(_utility__WEBPACK_IMPORTED_MODULE_1__["updateObject"])(state, {
    isAuthenticated: false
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
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/redux.js");
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux-thunk */ "./node_modules/redux-thunk/es/index.js");



var composeEnhances = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || redux__WEBPACK_IMPORTED_MODULE_1__["compose"];
var store = Object(redux__WEBPACK_IMPORTED_MODULE_1__["createStore"])(_reducers_auth__WEBPACK_IMPORTED_MODULE_0__["default"], composeEnhances(Object(redux__WEBPACK_IMPORTED_MODULE_1__["applyMiddleware"])(redux_thunk__WEBPACK_IMPORTED_MODULE_2__["default"])));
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
/* harmony default export */ __webpack_exports__["default"] = ("data:image/jpeg;base64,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");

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
exports.push([module.i, "@media only screen and (max-width: 767px) {\n    .btn-group {\n      display: block;\n    }\n    \n    .btn-group .btn {\n      display: block;\n      float: none;\n      width: 100%;\n    }\n  }\n\n\n.cursor-pointer{\n    cursor: pointer;\n}\n\n.small-text {\n  font-size: small;\n}\n\nbody {\n  background-color: #F5F5DC\n}\n", ""]);
// Exports
module.exports = exports;


/***/ })

/******/ });
//# sourceMappingURL=main.463c7a5f.js.map