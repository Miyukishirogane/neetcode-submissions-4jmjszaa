class Solution {
    isPalindrome(s: string): boolean {
        let left = 0;
        let right = s.length - 1;

        while (left < right) {

            // Bỏ ký tự không phải chữ hoặc số bên trái
            while (left < right && !this.isAlphaNumeric(s[left])) {
                left++;
            }

            // Bỏ ký tự không phải chữ hoặc số bên phải
            while (left < right && !this.isAlphaNumeric(s[right])) {
                right--;
            }

            // So sánh không phân biệt hoa thường
            if (s[left].toLowerCase() !== s[right].toLowerCase()) {
                return false;
            }

            left++;
            right--;
        }

        return true;
    }

    private isAlphaNumeric(char: string): boolean {
        return /^[a-zA-Z0-9]$/.test(char);
    }
}