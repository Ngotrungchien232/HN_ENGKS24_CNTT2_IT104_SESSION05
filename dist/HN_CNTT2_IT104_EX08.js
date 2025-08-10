"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Sach {
    ma;
    ten;
    tacGia;
    constructor(ma, ten, tacGia) {
        this.ma = ma;
        this.ten = ten;
        this.tacGia = tacGia;
    }
    layMa() {
        return this.ma;
    }
}
class ThuVien {
    danhSachSach = [];
    themSach(sach) {
        this.danhSachSach.push(sach);
    }
    timSachTheoTen(tuKhoa) {
        let ketQua = this.danhSachSach.filter(sach => sach.ten.toLowerCase().includes(tuKhoa.toLowerCase()));
        if (ketQua.length > 0) {
            console.log(`Cac sach tim thay voi tu khoa "${tuKhoa}":`);
            ketQua.forEach(sach => {
                console.log(`Ma: ${sach.layMa()} | Ten: ${sach.ten} | Tac gia: ${sach.tacGia}`);
            });
        }
        else {
            console.log(`Khong tim thay sach nao voi tu khoa "${tuKhoa}"`);
        }
    }
}
let thuVien = new ThuVien();
thuVien.themSach(new Sach(1, "De men phieu luu ky", "To Hoai"));
thuVien.themSach(new Sach(2, "Lao Hac", "Nam Cao"));
thuVien.themSach(new Sach(3, "Nhat ky trong tu", "Ho Chi Minh"));
thuVien.timSachTheoTen("De men"); // Co ket qua
thuVien.timSachTheoTen("Harry Potter"); // Khong tim thay
