import { useState } from 'react';
import { ArrowLeft, Award, TrendingUp, Users, Share2, Trophy } from 'lucide-react';

interface CommunityHubProps {
  onBack: () => void;
  userPoints: number;
}

export default function CommunityHub({ onBack, userPoints }: CommunityHubProps) {
  const [showShareCard, setShowShareCard] = useState(false);

  const getUserLevel = (points: number) => {
    if (points >= 150) return { level: 'Gold', color: 'text-yellow-600', bgColor: 'bg-yellow-100', icon: '🥇' };
    if (points >= 51) return { level: 'Silver', color: 'text-gray-600', bgColor: 'bg-gray-100', icon: '🥈' };
    return { level: 'Bronze', color: 'text-orange-600', bgColor: 'bg-orange-100', icon: '🥉' };
  };

  const level = getUserLevel(userPoints);

  const stats = {
    medicinesRescued: Math.floor(userPoints / 10),
    peopleHelped: Math.floor(userPoints / 15),
    contributionDays: Math.floor(userPoints / 5),
    impactScore: userPoints * 10,
  };

  const leaderboard = [
    { name: 'Rajesh Kumar', points: 235, level: 'Gold' },
    { name: 'Priya Sharma', points: 189, level: 'Gold' },
    { name: 'You', points: userPoints, level: level.level },
    { name: 'Amit Patel', points: 142, level: 'Silver' },
    { name: 'Neha Singh', points: 98, level: 'Silver' },
  ].sort((a, b) => b.points - a.points);

  const userRank = leaderboard.findIndex((user) => user.name === 'You') + 1;

  const handleShare = () => {
    setShowShareCard(true);
    setTimeout(() => setShowShareCard(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {showShareCard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-50 rounded-2xl shadow-2xl p-8 max-w-md w-full animate-bounce">
            <div className="text-center">
              <Trophy className="w-16 h-16 text-[#4baca0] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Impact Card Created!</h3>
              <p className="text-gray-600 mb-4">Your social impact card is ready to share (Mock)</p>
              <div className="bg-gradient-to-r from-[#4baca0] to-sky-700 text-white rounded-xl p-6 transform transition duration-500 hover:scale-105">
                <h4 className="text-xl font-bold mb-2">I've helped {stats.peopleHelped} people</h4>
                <p className="text-lg">through HealthSense community!</p>
                <p className="text-3xl font-bold mt-4">{userPoints} Points</p>
                <p className="text-sm opacity-90 mt-2">{level.level} Level Member</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="sticky top-0 bg-gradient-to-r from-[#4baca0] to-sky-700 shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white hover:bg-white/20 px-4 py-2 rounded-full transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4baca0] mb-2">Community Impact Hub</h1>
          <p className="text-gray-600">Your contribution to community health</p>
        </div>

        <div className="bg-gradient-to-r from-[#4baca0] to-sky-700 rounded-3xl shadow-2xl p-8 mb-8 text-white transform transition duration-500 hover:scale-105">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Welcome, Health Hero!</h2>
              <p className="text-xl opacity-90">You're making a real difference</p>
            </div>
            <div className="text-6xl">{level.icon}</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl font-bold mb-1">{userPoints}</div>
              <div className="text-sm opacity-90">Total Points</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl font-bold mb-1">#{userRank}</div>
              <div className="text-sm opacity-90">Rank</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl font-bold mb-1">{level.level}</div>
              <div className="text-sm opacity-90">Level</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-3xl font-bold mb-1">{stats.impactScore}</div>
              <div className="text-sm opacity-90">Impact Score</div>
            </div>
          </div>
        </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-10 h-10 text-[#4baca0]" />
              <span className="text-3xl font-bold text-gray-800">{stats.medicinesRescued}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Medicines Rescued</h3>
            <p className="text-sm text-gray-600 mt-2">Unused medicines shared</p>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-sky-700" />
              <span className="text-3xl font-bold text-gray-800">{stats.peopleHelped}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">People Helped</h3>
            <p className="text-sm text-gray-600 mt-2">Lives touched by your actions</p>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10 text-[#4baca0]" />
              <span className="text-3xl font-bold text-gray-800">{stats.contributionDays}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Contribution Days</h3>
            <p className="text-sm text-gray-600 mt-2">Active participation</p>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all hover:bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <Trophy className="w-10 h-10 text-yellow-500" />
              <span className="text-3xl font-bold text-gray-800">{userPoints}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Points Earned</h3>
            <p className="text-sm text-gray-600 mt-2">Your reward balance</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform transition duration-500 hover:bg-white/90">
            <div className="flex items-center space-x-3 mb-6">
              <Trophy className="w-8 h-8 text-[#4baca0]" />
              <h2 className="text-2xl font-bold text-gray-800">Your Badges</h2>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className={`${level.bgColor} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">🥉</div>
                <p className={`text-xs font-semibold ${userPoints >= 0 ? 'text-orange-800' : 'text-gray-400'}`}>
                  Bronze
                </p>
                <p className="text-xs text-gray-600">0 pts</p>
              </div>

              <div className={`${userPoints >= 51 ? 'bg-gray-100' : 'bg-gray-50'} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">🥈</div>
                <p className={`text-xs font-semibold ${userPoints >= 51 ? 'text-gray-800' : 'text-gray-400'}`}>
                  Silver
                </p>
                <p className="text-xs text-gray-600">51 pts</p>
              </div>

              <div className={`${userPoints >= 150 ? 'bg-yellow-100' : 'bg-gray-50'} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">🥇</div>
                <p className={`text-xs font-semibold ${userPoints >= 150 ? 'text-yellow-800' : 'text-gray-400'}`}>
                  Gold
                </p>
                <p className="text-xs text-gray-600">150 pts</p>
              </div>

              <div className={`${stats.medicinesRescued >= 5 ? 'bg-green-100' : 'bg-gray-50'} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">💊</div>
                <p className={`text-xs font-semibold ${stats.medicinesRescued >= 5 ? 'text-green-800' : 'text-gray-400'}`}>
                  Lifesaver
                </p>
                <p className="text-xs text-gray-600">5 meds</p>
              </div>

              <div className={`${stats.peopleHelped >= 10 ? 'bg-blue-100' : 'bg-gray-50'} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">❤️</div>
                <p className={`text-xs font-semibold ${stats.peopleHelped >= 10 ? 'text-blue-800' : 'text-gray-400'}`}>
                  Hero
                </p>
                <p className="text-xs text-gray-600">10 helped</p>
              </div>

              <div className={`${stats.contributionDays >= 20 ? 'bg-purple-100' : 'bg-gray-50'} rounded-xl p-4 text-center transform hover:scale-110 transition-all`}>
                <div className="text-4xl mb-2">⭐</div>
                <p className={`text-xs font-semibold ${stats.contributionDays >= 20 ? 'text-purple-800' : 'text-gray-400'}`}>
                  Champion
                </p>
                <p className="text-xs text-gray-600">20 days</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl shadow-xl p-6 transform transition duration-500 hover:bg-white/90">
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="w-8 h-8 text-[#4baca0]" />
              <h2 className="text-2xl font-bold text-gray-800">Community Leaderboard</h2>
            </div>

            <div className="space-y-3">
              {leaderboard.map((user, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                    user.name === 'You'
                      ? 'bg-gradient-to-r from-[#4baca0] to-sky-700 text-white shadow-lg scale-105'
                      : 'bg-slate-50 hover:bg-white/90'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        user.name === 'You' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <p className={`font-semibold ${user.name === 'You' ? 'text-white' : 'text-gray-800'}`}>
                        {user.name}
                      </p>
                      <p className={`text-xs ${user.name === 'You' ? 'text-white/80' : 'text-gray-600'}`}>
                        {user.level} Level
                      </p>
                    </div>
                  </div>
                  <div className={`text-right ${user.name === 'You' ? 'text-white' : 'text-gray-800'}`}>
                    <p className="font-bold text-lg">{user.points}</p>
                    <p className={`text-xs ${user.name === 'You' ? 'text-white/80' : 'text-gray-600'}`}>points</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl shadow-xl p-8 text-center transform transition duration-500 hover:bg-white/90">
          <Share2 className="w-16 h-16 text-[#4baca0] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Share Your Impact</h2>
          <p className="text-gray-600 mb-6">
            Inspire others to join the community and make a difference together
          </p>
          <button
            onClick={handleShare}
            className="bg-gradient-to-r from-[#4baca0] to-sky-700 hover:bg-sky-700 text-white font-bold px-8 py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Create Impact Card
          </button>
        </div>
      </div>
    </div>
  );
}
