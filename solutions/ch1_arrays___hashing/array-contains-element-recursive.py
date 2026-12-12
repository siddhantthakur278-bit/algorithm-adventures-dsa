class Solution:
    def solve(self, nums: list, target: int) -> int:
        nums.sort()
        l=0
        r=len(nums)-1
        for i in range(0,r+1):
             if nums[i]==target:
                  return 1
        return 0