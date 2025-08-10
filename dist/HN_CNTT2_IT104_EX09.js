"use strict";
///Object.defineProperty(exports, "__esModule", { value: true });
class Sach {
    ma;
    ten;
    tacGia;
    namXuatBan;
    constructor(ma, ten, tacGia, namXuatBan) {
        this.ma = ma;
        this.ten = ten;
        this.tacGia = tacGia;
        this.namXuatBan = namXuatBan;
    }
    layMa() {
        return this.ma;
    }
    layTen() {
        return this.ten;
    }
    layTacGia() {
        return this.tacGia;
    }
    layNamXuatBan() {
        return this.namXuatBan;
    }
    suaTen(ten) {
        this.ten = ten;
    }
    suaTacGia(tacGia) {
        this.tacGia = tacGia;
    }
    suaNamXuatBan(nam) {
        this.namXuatBan = nam;
    }
}
class ThuVien {
    danhSachSach = [];
    themSach(sach) {
        this.danhSachSach.push(sach);
    }
    xoaSachTheoMa(ma) {
        let viTri = this.danhSachSach.findIndex(sach => sach.layMa() === ma);
        if (viTri !== -1) {
            this.danhSachSach.splice(viTri, 1);
            console.log(`Da xoa sach co ma ${ma}`);
        }
        else {
            console.log(`Khong tim thay sach co ma ${ma}`);
        }
    }
    capNhatSachTheoMa(ma, tenMoi, tacGiaMoi, namMoi) {
        let sach = this.danhSachSach.find(s => s.layMa() === ma);
        if (sach) {
            sach.suaTen(tenMoi);
            sach.suaTacGia(tacGiaMoi);
            sach.suaNamXuatBan(namMoi);
            console.log(`Da cap nhat thong tin sach co ma ${ma}`);
        }
        else {
            console.log(`Khong tim thay sach co ma ${ma}`);
        }
    }
    hienThiSach() {
        console.log("Danh sach sach trong thu vien:");
        this.danhSachSach.forEach(sach => {
            console.log(`Ma: ${sach.layMa()} | Ten: ${sach.layTen()} | Tac gia: ${sach.layTacGia()} | Nam XB: ${sach.layNamXuatBan()}`);
        });
    }
}
let thuVien = new ThuVien();
thuVien.themSach(new Sach(1, "De men phieu luu ky", "To Hoai", 1941));
thuVien.themSach(new Sach(2, "Lao Hac", "Nam Cao", 1943));
thuVien.themSach(new Sach(3, "Nhat ky trong tu", "Ho Chi Minh", 1942));
thuVien.hienThiSach();
console.log("\n--- Xoa sach ma 2 ---");
thuVien.xoaSachTheoMa(2);
thuVien.hienThiSach();
console.log("\n--- Cap nhat thong tin sach ma 1 ---");
thuVien.capNhatSachTheoMa(1, "De men phieu luu ky - Ban moi", "To Hoai", 2020);
thuVien.hienThiSach();
