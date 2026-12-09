class MultisignThree {

    constructor(mag, sign) {
        this.mag = mag;
        this.sign = sign;
    }

    add(other) {
        let newMag = 0;
        let newSign = 0;
        if (other.sign===this.sign) {
            newMag = this.mag + other.mag;
            newSign = this.sign;
        } 
        else {
            if (other.mag>this.mag) {
                newMag = other.mag-this.mag;
                newSign = other.sign;
            }
            else if (other.mag<this.mag) {
                newMag = this.mag-other.mag;
                newSign = this.sign;
            }
            else {
                newMag = 0;
                newSign = 0;
            }
        }
        return new MultisignThree(
            newMag,
            newSign
        );
    }

    mul(other) {
        let newMag = 0;
        let newSign = 0;
        if (other.mag===0 || this.mag===0) {
            newMag = 0;
            newSign = 0;
        } 
        else {
            newMag = other.mag * this.mag
            newSign = 1+((other.sign+this.sign-2)%3);
        }
        return new MultisignThree(
            newMag,
            newSign
        );
    }
}

const a = new MultisignThree(1,3);
const b = new MultisignThree(0.5,1);
console.log(a.add(b));