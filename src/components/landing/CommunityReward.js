import Image from "next/image";

export function CommunityReward() {
  return (
    <div className="container custom-section" id="community">
      <div className="row align-items-center justify-content-center">
        <div className="row text-center wow fadeInUp" data-wow-delay="0.3s">
          <p className="maintitle">
            Community <span> Rewards</span>
          </p>
          <p className="subtitle">
            Unlocking Potential with IFV Token and Earn Passive and Active
            Incomes
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4 mb-4 d-flex">
          <div className="howtostartbox">
            <div className="row">
              <div className="col-md-12">
                <div className="start-countbox">
                  <Image
                    src="/assets/images/landing/reward-refel.png"
                    alt="multi-type referral reward icon"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p className="start-heading">Multi-Type Referral Program</p>
                <p className="start-des mb-0">
                  Earn by Referring Others: Our Multi-Type Referral Program is
                  structured to reward users who refer new traders to our
                  platform. When your referrals register and trade, or
                  participate in specific activities on InflivExchange, you
                  receive a commission upto 70% of their trade or other
                  activities in Indian Rupees.
                </p>
              </div>
            </div>

            <div className="startbox-layer"></div>
          </div>
        </div>

        <div className="col-md-4 mb-4 d-flex">
          <div className="howtostartbox">
            <div className="row">
              <div className="col-md-12">
                <div className="start-countbox">
                  <Image
                    src="/assets/images/landing/reward-ifv.png"
                    alt="IFV holding reward icon"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p className="start-heading">IFV Holding Rewards</p>
                <p className="start-des mb-0">
                  Hold and Earn: Users have the opportunity to hod their IFV
                  Tokens directly on our platform. Hoding not involves locking
                  any portion of token . In return without any term, holder
                  receive IFV Hold Reward every 60 minutes, which is your
                  passive income.
                </p>
              </div>
            </div>

            <div className="startbox-layer"></div>
          </div>
        </div>

        <div className="col-md-4 mb-4 d-flex">
          <div className="howtostartbox">
            <div className="row">
              <div className="col-md-12">
                <div className="start-countbox">
                  <Image
                    src="/assets/images/landing/reward-vlp.png"
                    alt="virtual VLP reward icon"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p className="start-heading">
                  Virtual VLP (Volume Liquidity Provider) Reward
                </p>
                <p className="start-des mb-0">
                  Volume-Based Rewards: The VLP Reward system is designed to
                  reward users based on their refer liquid amount volume. This
                  passive income stream benefits active users by giving virtual
                  VLP amount upto 70% of their refer liquid amount volume and .
                </p>
              </div>
            </div>

            <div className="startbox-layer"></div>
          </div>
        </div>

        <div className="col-md-6 mb-4 d-flex">
          <div className="howtostartbox">
            <div className="row">
              <div className="col-md-12">
                <div className="start-countbox">
                  <Image
                    src="/assets/images/landing/high-lp.png"
                    alt="high liquidity provider reward icon"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p className="start-heading">
                  High LP (Liquidity Provider) Reward
                </p>
                <p className="start-des mb-0">
                  Boost Your Earnings by Providing Liquidity: Users who
                  contribute to the liquidity pools of selected trading pairs on
                  our platform will earn LP Rewards. By adding your assets to
                  these pools, you help facilitate smoother trades and, in
                  return, earn a portion of the trading fees generated every 60
                  minutes.
                </p>
              </div>
            </div>

            <div className="startbox-layer"></div>
          </div>
        </div>

        <div className="col-md-6 d-flex">
          <div className="howtostartbox">
            <div className="row">
              <div className="col-md-12">
                <div className="start-countbox">
                  <Image
                    src="/assets/images/landing/reward-community.png"
                    alt="community reward icon"
                    width={48}
                    height={48}
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p className="start-heading">
                  Join the InflivExchange Community
                </p>
                <p className="start-des mb-0">
                  Our Community Rewards program is more than just an incentive
                  system; it's a way for us to give back to our users and
                  empower them to grow with us. By participating in these reward
                  schemes, you're not only enhancing your own financial
                  portfolio but also contributing to the strength and liquidity
                  of the InflivExchange ecosystem.
                </p>
              </div>
            </div>

            <div className="startbox-layer"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
