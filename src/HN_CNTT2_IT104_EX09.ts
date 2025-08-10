class Sach {
    private ma: number;
    private ten: string;
    private tacGia: string;
    private namXuatBan: number;

    constructor(ma: number, ten: string, tacGia: string, namXuatBan: number) {
        this.ma = ma;
        this.ten = ten;
        this.tacGia = tacGia;
        this.namXuatBan = namXuatBan;
    }

  
    layMa(): number {
        return this.ma;
    }

    layTen(): string {
        return this.ten;
    }

    layTacGia(): string {
        return this.tacGia;
    }

    layNamXuatBan(): number {
        return this.namXuatBan;
    }


    suaTen(ten: string) {
        this.ten = ten;
    }

    suaTacGia(tacGia: string) {
        this.tacGia = tacGia;
    }

    suaNamXuatBan(nam: number) {
        this.namXuatBan = nam;
    }
}

class ThuVien {
    private danhSachSach: Sach[] = [];

    themSach(sach: Sach) {
        this.danhSachSach.push(sach);
    }


    xoaSachTheoMa(ma: number) {
        let viTri = this.danhSachSach.findIndex(sach => sach.layMa() === ma);
        if (viTri !== -1) {
            this.danhSachSach.splice(viTri, 1);
            console.log(`Da xoa sach co ma ${ma}`);
        } else {
            console.log(`Khong tim thay sach co ma ${ma}`);
        }
    }


    capNhatSachTheoMa(ma: number, tenMoi: string, tacGiaMoi: string, namMoi: number) {
        let sach = this.danhSachSach.find(s => s.layMa() === ma);
        if (sach) {
            sach.suaTen(tenMoi);
            sach.suaTacGia(tacGiaMoi);
            sach.suaNamXuatBan(namMoi);
            console.log(`Da cap nhat thong tin sach co ma ${ma}`);
        } else {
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
