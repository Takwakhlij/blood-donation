"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.HomeComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var HomeComponent = /** @class */ (function () {
    function HomeComponent() {
        this.images = [
            { src: 'https://linformateurdebourgogne.com/wp-content/uploads/2020/10/merci-sang.jpg', alt: 'Don de sang 1' },
            { src: 'http://www.cnts.tn/media/k2/items/cache/542390225756f78888142d54f3d17e01_XL.jpg', alt: 'Don de sang 2' },
            { src: 'https://reussistonifsi.fr/wp-content/uploads/2024/04/Infographie-Les-differents-composants-du-sang-1024x576.png', alt: 'Don de sang 3' },
            { src: 'https://i.pinimg.com/736x/bf/85/22/bf8522499630e7de1cb6e89d22045944--don-du-sang-messages.jpg', alt: 'Don de sang 4' },
            { src: 'https://th.bing.com/th/id/R.18e30011d6bdbc32ce7dda26bceb9465?rik=sjguDWxT%2bavQcg&pid=ImgRaw&r=0', alt: 'Don de sang 5' },
            { src: 'https://www.cfapharmacie.com/wp-content/uploads/2023/06/schema-don-du-sang-600x510.png', alt: 'Don de sang 6' }
        ];
        this.currentSlide = 0;
    }
    HomeComponent.prototype.ngOnInit = function () {
        this.startAutoSlide();
    };
    HomeComponent.prototype.ngOnDestroy = function () {
        clearInterval(this.intervalId);
    };
    HomeComponent.prototype.startAutoSlide = function () {
        var _this = this;
        this.intervalId = setInterval(function () {
            _this.nextSlide();
        }, 5000);
    };
    HomeComponent.prototype.nextSlide = function () {
        this.currentSlide = (this.currentSlide + 1) % this.images.length;
    };
    HomeComponent.prototype.prevSlide = function () {
        this.currentSlide = (this.currentSlide - 1 + this.images.length) % this.images.length;
    };
    HomeComponent.prototype.goToSlide = function (index) {
        this.currentSlide = index;
    };
    HomeComponent = __decorate([
        core_1.Component({
            selector: 'app-home',
            standalone: true,
            imports: [common_1.CommonModule],
            templateUrl: './home.component.html',
            styleUrls: ['./home.component.scss']
        })
    ], HomeComponent);
    return HomeComponent;
}());
exports.HomeComponent = HomeComponent;
